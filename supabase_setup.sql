-- =====================================================================
-- Preciso declarar o IR?  |  banco de leads (Supabase, plano gratuito)
-- Cole tudo no SQL Editor do Supabase e clique em RUN.
-- =====================================================================

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),

  -- quem é
  nome             text not null check (char_length(nome) between 1 and 120),
  email            text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  whatsapp         text check (whatsapp is null or char_length(whatsapp) <= 30),
  aceite_emails    boolean not null default false,   -- só mande e-mail de marketing se true

  -- resultado do teste
  segmento         text not null check (segmento in ('A','B','C','D')),
                   -- A = obrigado + mexeu na bolsa | B = obrigado, sem bolsa
                   -- C = não obrigado, mas vale declarar (prejuízo) | D = tá liberado
  obrigado         boolean not null,
  investidor       boolean not null default false,   -- mexeu na bolsa ou tem investimento no exterior
  mexeu_bolsa      boolean not null default false,
  motivos          text[]  not null default '{}',    -- ids das regras que obrigaram
  duvidas          text[]  not null default '{}',    -- perguntas em que marcou "não sei"
  respostas        jsonb   not null default '{}',    -- todas as respostas
  regras_versao    text,                             -- ex.: base-2026 (troque quando mudar CORTES)

  -- origem
  utm              jsonb not null default '{}',
  origem           text,

  -- controle de conversão (você atualiza pelo painel)
  email_enviado_em timestamptz,
  status           text not null default 'novo'      -- novo | contatado | convertido | descartado
);

create index if not exists leads_email_idx      on public.leads (lower(email));
create index if not exists leads_created_idx    on public.leads (created_at desc);
create index if not exists leads_segmento_idx   on public.leads (segmento);

-- ---------------------------------------------------------------------
-- Segurança: o site (chave "anon") só consegue INSERIR. Não lê, não edita, não apaga.
-- ---------------------------------------------------------------------
alter table public.leads enable row level security;

drop policy if exists "site_pode_inserir" on public.leads;
create policy "site_pode_inserir" on public.leads
  for insert to anon
  with check (true);

revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

-- ---------------------------------------------------------------------
-- "Abas da planilha": visões prontas pra consultar e exportar em CSV.
-- security_invoker = o site (anon) continua sem enxergar nada por elas.
-- ---------------------------------------------------------------------
create or replace view public.leads_investidores with (security_invoker = true) as
  select created_at, nome, email, whatsapp, aceite_emails, segmento, obrigado, motivos, duvidas, status
  from public.leads
  where investidor
  order by created_at desc;

create or replace view public.leads_nao_investe with (security_invoker = true) as
  select created_at, nome, email, whatsapp, aceite_emails, segmento, obrigado, motivos, duvidas, status
  from public.leads
  where not investidor
  order by created_at desc;

-- fila de envio: gente que aceitou e-mail e ainda não recebeu
create or replace view public.leads_para_email with (security_invoker = true) as
  select id, created_at, nome, email, segmento, obrigado, investidor, motivos
  from public.leads
  where aceite_emails and email_enviado_em is null
  order by created_at;

revoke all on public.leads_investidores, public.leads_nao_investe, public.leads_para_email from anon, authenticated;
