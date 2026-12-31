# Preciso declarar o IR? | como colocar no ar com banco de leads grátis

Você tem 4 arquivos:

| Arquivo | Pra que serve |
|---|---|
| `docs/index.html` | O site inteiro (abertura, 10 perguntas, captura, 4 resultados). Não precisa instalar nada. |
| `supabase_setup.sql` | Cria a tabela `leads` no banco, com segurança e as "abas" Investidores / Não investe. |
| `relatorio_leads.gs` | Manda o resumo diário dos leads por e-mail (Google Apps Script). Veja a seção 8. |
| `LEIA-ME.md` | Este guia. |

## 1. Criar o banco (Supabase, grátis) · ~5 min

1. Crie uma conta em **supabase.com** e clique em **New project** (guarde a senha do banco).
2. Quando o projeto abrir, vá em **SQL Editor → New query**, cole o conteúdo de `supabase_setup.sql` e clique em **Run**.
3. Vá em **Project Settings → API** e copie:
   - **Project URL** (algo como `https://abcdxyz.supabase.co`)
   - **anon public key**

> A chave `anon` pode ficar no site: ela só consegue **inserir** leads. Ninguém consegue ler a lista por ela. A chave `service_role` **nunca** vai no site.

**Banco que já existe:** quando o `supabase_setup.sql` mudar, rode o arquivo inteiro de novo **antes** de publicar a versão nova do site. Os leads salvos não são apagados.

## 2. Ligar o site ao banco

Abra `docs/index.html`, procure o bloco `CONFIG` no começo do `<script>` e preencha:

```js
SUPABASE_URL: 'https://abcdxyz.supabase.co',
SUPABASE_ANON_KEY: 'eyJ...',
```

Enquanto esses campos estiverem vazios, o site funciona em **modo teste**: o quiz roda inteiro, mas os leads ficam só no navegador de quem testou.

## 3. Colocar no ar (grátis)

O site está no **GitHub Pages**: https://bernardop-d.github.io/preciso-declarar-ir/

Ele publica a pasta `docs/` da branch `main`. Pra atualizar, mude o `docs/index.html`, faça commit e push na `main`; em um ou dois minutos a nova versão entra no ar.

Se mudar de hospedagem (Netlify, Cloudflare Pages ou Vercel), envie só a pasta `docs/`.

Depois, se quiser, aponte seu domínio (ex.: `precisodeclarar.com.br`) pra lá.

## 4. Testar de ponta a ponta

1. Abra o site publicado e faça o quiz com um e-mail seu.
2. No Supabase, **Table Editor → leads**: seu lead deve aparecer.
3. Teste os 4 desfechos:
   - **A**: mexeu na bolsa + vendas acima de R$ 40 mil
   - **B**: não mexeu na bolsa + rendimentos "Mais que isso"
   - **C**: mexeu na bolsa, nenhuma regra obriga, mas teve prejuízo
   - **D**: tudo "Não"
4. Dica: o quiz ignora envios em menos de 4 segundos (anti-robô). Se testar rápido demais, o lead não é gravado.

## 5. Onde ver e exportar os leads (as "abas")

No Supabase, em **Table Editor**, escolha:

- `leads_investidores`: quem mexeu na bolsa (aba "Investidores")
- `leads_nao_investe`: o resto (aba "Não investe")
- `leads_para_email`: segmentos A, C e D que aceitaram receber e-mail e ainda não receberam nada (B não recebe)

Cada uma tem o botão **Export → CSV**. A coluna `status` (novo / contatado / convertido / descartado) você edita direto no painel pra acompanhar a conversão.

## 6. Conversão: como transformar lead em cliente (próximo passo)

Esta versão **capta e segmenta**. O envio de e-mail ainda não é automático. Duas formas gratuitas de começar:

- **Manual/rápido**: exporte `leads_para_email` em CSV e importe numa ferramenta de e-mail com plano grátis (Brevo, MailerLite, etc.). Crie uma sequência por segmento (A, C e D, como no seu mapa) e use a coluna `motivos` pra personalizar.
- **Automático**: ligar o Supabase a um serviço de e-mail via Database Webhook ou Edge Function, disparando o e-mail certo quando entra um lead novo. Dá pra montar depois.

Quando o e-mail estiver saindo, troque `EMAIL_AUTOMATICO: false` para `true` no `CONFIG`. Aí as telas de resultado passam a dizer "foi enviado pro seu e-mail" (enquanto for `false`, dizem "já já te mando", pra não prometer o que ainda não acontece). Nos dois casos, só quem marcou a caixa de e-mails vê essa promessa.

## 7. Atualizar os valores quando a Receita publicar as regras de 2027

Tudo está em `CONFIG.CORTES` (e os textos se ajustam sozinhos):

```js
CORTES: { vendasBolsa: 40000, acoesMes: 20000, rendimentosTributaveis: 35584,
          isentos: 200000, patrimonio: 800000, rural: 177920 }
```

Troque também `REGRAS_VERSAO` (ex.: `'2027'`) e `ATUALIZADO_EM`. Cada lead guarda a versão das regras usada.

## 8. Resumo diário dos leads por e-mail (Gmail) · ~10 min

O arquivo `relatorio_leads.gs` manda todo dia, às 2h da manhã, um e-mail com os leads que entraram desde o último envio. O e-mail traz a contagem por segmento (A, B, C e D), uma tabela separada em **Investidores** e **Não investe** e a planilha em CSV anexa. Em dia sem lead novo, o e-mail sai do mesmo jeito, avisando "Nenhum lead novo" (para desligar, troque `MANDA_SEM_LEADS` para `false`).

1. Entre em **script.google.com** com a conta Google que vai enviar e clique em **Novo projeto**. Dê um nome, por exemplo "Leads quiz IR".
2. Apague o que vier no editor, cole o conteúdo de `relatorio_leads.gs` e preencha `EMAIL_CHEFE` no começo do arquivo com o e-mail da chefe. Para mandar para mais de uma pessoa, separe os e-mails com vírgula. Salve.
3. No Supabase, vá em **Project Settings → API Keys** e copie a **secret key** (`sb_secret_...`). Se o projeto for antigo, a chave se chama `service_role`.
4. No Apps Script, abra **Configurações do projeto** (a engrenagem). Em **Propriedades do script**, clique em **Adicionar propriedade**, com nome `SUPABASE_SECRET_KEY` e, como valor, a chave copiada. Salve.
5. Volte ao **Editor**, escolha a função `testar` no menu de cima e clique em **Executar**. Na primeira vez, o Google pede autorização: clique em **Revisar permissões**, escolha a sua conta, depois **Avançado → Acessar (não seguro)** e **Permitir**. É o aviso padrão para scripts pessoais. Você recebe no **seu** e-mail um teste com os leads dos últimos 7 dias.
6. Se o teste estiver certo, escolha a função `instalarGatilho` e clique em **Executar**. Pronto: o resumo passa a ir para a chefe todo dia às 2h da manhã.

> A chave secreta lê e altera todos os leads. Ela fica só nas Propriedades do script, na sua conta Google. **Nunca** cole a chave no `relatorio_leads.gs` do repositório (ele é público) nem no site.

- Para mudar o horário, troque `HORA` e rode `instalarGatilho` de novo.
- Se der erro (banco pausado, chave errada), o Google manda um aviso de falha para o dono do script. O resumo seguinte inclui os leads que ficaram para trás.
- O Gmail gratuito envia até 100 e-mails por dia por script. Para um resumo diário, sobra.

## Pontos de atenção

- **Plano grátis do Supabase** pode pausar projetos sem uso por um tempo. Confira as regras atuais do plano e, se ficar parado, é só reativar no painel.
- **LGPD**: a caixa "Topo receber e-mails" vem **desmarcada** de propósito (consentimento precisa ser ativo). Só envie marketing pra quem tem `aceite_emails = true`. Vale ter uma página de política de privacidade e um link de descadastro nos e-mails.
- O site avisa "Não sou contadora"; mantenha esse texto.
