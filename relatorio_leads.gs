/* =====================================================================
   Preciso declarar o IR? | resumo diário de leads por e-mail
   Roda no Google Apps Script (script.google.com), na sua conta Google.
   Lê os leads novos do Supabase e manda um e-mail com resumo, tabela e CSV.
   Passo a passo no LEIA-ME.md, seção 8.

   A chave secreta do Supabase NÃO fica aqui: vai em
   Configurações do projeto → Propriedades do script → SUPABASE_SECRET_KEY.
   ===================================================================== */

const RELATORIO = {
  EMAIL_CHEFE: '',                     // quem recebe o resumo (separe vários com vírgula)
  SUPABASE_URL: 'https://aoiuxtsrhscnmrqxkdlx.supabase.co',
  TABELA: 'leads',
  HORA: 8,                             // hora do envio, horário de Brasília
  FUSO: 'America/Sao_Paulo',
  MANDA_SEM_LEADS: false               // true = manda e-mail mesmo em dia sem lead
};

const SEGMENTOS = {
  A: 'Obrigado a declarar, mexeu na bolsa',
  B: 'Obrigado a declarar, sem bolsa',
  C: 'Não obrigado, mas teve prejuízo',
  D: 'Tá liberado'
};

const MOTIVOS = {
  vendas: 'vendas na bolsa acima do limite',
  fiis: 'lucro com FII, ETF, BDR, opção ou futuro',
  daytrade: 'lucro em day trade',
  acoes20: 'ações acima do limite no mês, com lucro',
  exterior: 'investimento no exterior',
  rendimentos: 'rendimentos tributáveis acima do limite',
  isentos: 'isentos ou na fonte acima do limite',
  ganho: 'vendeu bem com lucro',
  patrimonio: 'patrimônio acima do limite',
  rural7a: 'atividade rural acima do limite',
  imovel180: 'imóvel trocado em 180 dias',
  mudou: 'passou a morar no Brasil',
  offshore: 'empresa no exterior ou trust'
};

const PERGUNTAS = {
  bolsa: 'bolsa', vendas: 'vendas na bolsa', fiis: 'FII e outros', daytrade: 'day trade',
  acoes20: 'ações no mês', prejuizo: 'prejuízo', exterior: 'exterior', rendimentos: 'rendimentos',
  isentos: 'isentos', ganho: 'ganho de capital', patrimonio: 'patrimônio', rural: 'rural',
  rural7a: 'receita rural', imovel180: 'imóvel em 180 dias', mudou: 'mudou pro Brasil', offshore: 'offshore'
};

/* ---------------------------------------------------------------------
   1. Rodado pelo gatilho todo dia: manda os leads que entraram desde o último envio.
   --------------------------------------------------------------------- */
function enviarResumo() {
  const props = PropertiesService.getScriptProperties();
  const desde = props.getProperty('ULTIMO_LEAD') || new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const leads = buscarLeads_(desde);

  if (!leads.length && !RELATORIO.MANDA_SEM_LEADS) return;
  if (!RELATORIO.EMAIL_CHEFE) throw new Error('Preencha EMAIL_CHEFE no começo do script.');

  enviar_(RELATORIO.EMAIL_CHEFE, leads, '');
  if (leads.length) props.setProperty('ULTIMO_LEAD', leads[leads.length - 1].created_at);
}

/* ---------------------------------------------------------------------
   2. Teste: manda pra VOCÊ os leads dos últimos 7 dias. Não mexe no controle do envio diário.
   --------------------------------------------------------------------- */
function testar() {
  const leads = buscarLeads_(new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString());
  enviar_(Session.getEffectiveUser().getEmail(), leads, '[TESTE] ');
}

/* ---------------------------------------------------------------------
   3. Rode uma vez pra ligar o envio diário. Rodar de novo não duplica.
   --------------------------------------------------------------------- */
function instalarGatilho() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'enviarResumo')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('enviarResumo').timeBased()
    .everyDays(1).atHour(RELATORIO.HORA).inTimezone(RELATORIO.FUSO).create();
}

/* ===================================================================== */

function buscarLeads_(desdeIso) {
  const chave = PropertiesService.getScriptProperties().getProperty('SUPABASE_SECRET_KEY');
  if (!chave) throw new Error('Falta a propriedade SUPABASE_SECRET_KEY (Configurações do projeto → Propriedades do script).');

  const campos = 'created_at,nome,email,whatsapp,aceite_emails,segmento,investidor,motivos,duvidas,status';
  const url = RELATORIO.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + RELATORIO.TABELA +
    '?select=' + campos +
    '&created_at=gt.' + encodeURIComponent(desdeIso) +
    '&order=created_at.asc&limit=1000';

  const headers = { apikey: chave };
  if (!chave.startsWith('sb_')) headers.Authorization = 'Bearer ' + chave;   // chave antiga (JWT)

  const r = UrlFetchApp.fetch(url, { headers: headers, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) {
    throw new Error('Supabase respondeu ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  }
  return JSON.parse(r.getContentText());
}

function enviar_(para, leads, prefixo) {
  const hoje = Utilities.formatDate(new Date(), RELATORIO.FUSO, 'dd/MM');
  const n = leads.length;
  const assunto = prefixo + 'Leads do quiz do IR · ' + hoje + ' · ' + (n === 1 ? '1 novo' : n + ' novos');

  const opcoes = { htmlBody: html_(leads), name: 'Preciso declarar o IR?' };
  if (n) {
    opcoes.attachments = [Utilities.newBlob(csv_(leads), 'text/csv',
      'leads-' + Utilities.formatDate(new Date(), RELATORIO.FUSO, 'yyyy-MM-dd') + '.csv')];
  }
  MailApp.sendEmail(para, assunto, texto_(leads), opcoes);
}

/* ---------- formatação ---------- */

function data_(iso) { return Utilities.formatDate(new Date(iso), RELATORIO.FUSO, 'dd/MM HH:mm'); }
function motivos_(l) { return (l.motivos || []).map(m => MOTIVOS[m] || m).join(', '); }
function duvidas_(l) { return (l.duvidas || []).map(d => PERGUNTAS[d] || d).join(', '); }
function esc_(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function contagem_(leads) {
  const c = { A: 0, B: 0, C: 0, D: 0 };
  leads.forEach(l => { c[l.segmento] = (c[l.segmento] || 0) + 1; });
  return c;
}

function texto_(leads) {
  if (!leads.length) return 'Nenhum lead novo desde o último resumo.';
  const c = contagem_(leads);
  return leads.length + ' leads novos.\n' +
    Object.keys(SEGMENTOS).map(s => s + ' (' + SEGMENTOS[s] + '): ' + c[s]).join('\n') +
    '\n\nA lista completa está no anexo.';
}

function html_(leads) {
  const tinta = '#17130F', cinza = '#6B625A', azul = '#2B4BDB', amarelo = '#FFD84D', fundo = '#FAF8F5';
  const fonte = "font-family:Montserrat,Arial,sans-serif;";
  const c = contagem_(leads);
  const aceitaram = leads.filter(l => l.aceite_emails).length;

  const titulo = '<h1 style="font-family:Outfit,Arial,sans-serif;font-weight:800;font-size:24px;color:' + tinta + ';margin:0 0 4px">' +
    (leads.length ? '<span style="background:' + amarelo + ';padding:0 4px">' + leads.length + (leads.length === 1 ? ' lead novo' : ' leads novos') + '</span> no quiz do IR' : 'Nenhum lead novo no quiz do IR') +
    '</h1><p style="margin:0 0 20px;color:' + cinza + '">desde o último resumo · ' + aceitaram + ' aceitaram receber e-mails</p>';

  const resumo = '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px">' +
    Object.keys(SEGMENTOS).map(s =>
      '<tr><td style="padding:6px 12px 6px 0;font-weight:700;color:' + azul + '">' + s + '</td>' +
      '<td style="padding:6px 16px 6px 0;color:' + tinta + '">' + SEGMENTOS[s] + '</td>' +
      '<td style="padding:6px 0;font-weight:700;color:' + tinta + ';text-align:right">' + c[s] + '</td></tr>'
    ).join('') + '</table>';

  const tabela = (nome, lista) => {
    if (!lista.length) return '';
    const th = t => '<th style="text-align:left;padding:8px;border-bottom:2px solid ' + tinta + ';font-size:12px;color:' + cinza + '">' + t + '</th>';
    const td = (t, extra) => '<td style="padding:8px;border-bottom:1px solid #E6E0D8;vertical-align:top;font-size:13px;' + (extra || '') + '">' + t + '</td>';
    return '<h2 style="font-family:Outfit,Arial,sans-serif;font-weight:800;font-size:18px;color:' + tinta + ';margin:24px 0 8px">' + nome + ' (' + lista.length + ')</h2>' +
      '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">' +
      '<tr>' + ['Quando', 'Nome', 'E-mail', 'WhatsApp', 'Seg.', 'Aceitou e-mail', 'Motivos'].map(th).join('') + '</tr>' +
      lista.map(l => '<tr>' +
        td(esc_(data_(l.created_at)), 'white-space:nowrap;color:' + cinza) +
        td(esc_(l.nome), 'font-weight:600') +
        td('<a href="mailto:' + esc_(l.email) + '" style="color:' + azul + '">' + esc_(l.email) + '</a>') +
        td(esc_(l.whatsapp || '')) +
        td(esc_(l.segmento), 'font-weight:700') +
        td(l.aceite_emails ? 'sim' : 'não') +
        td(esc_(motivos_(l)) + (l.duvidas && l.duvidas.length ? '<br><span style="color:' + cinza + '">dúvida em: ' + esc_(duvidas_(l)) + '</span>' : '')) +
      '</tr>').join('') + '</table>';
  };

  return '<div style="' + fonte + 'background:' + fundo + ';padding:24px;color:' + tinta + '">' +
    '<div style="max-width:900px;margin:0 auto">' + titulo +
    (leads.length ? resumo +
      tabela('Investidores', leads.filter(l => l.investidor)) +
      tabela('Não investe', leads.filter(l => !l.investidor)) +
      '<p style="margin-top:24px;font-size:12px;color:' + cinza + '">A planilha completa vai anexa (abre no Excel e no Google Planilhas). ' +
      'Só mande e-mail de divulgação pra quem tem "Aceitou e-mail" = sim.</p>' : '') +
    '</div></div>';
}

function csv_(leads) {
  const cel = v => {
    let s = String(v == null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;           // evita fórmula ao abrir no Excel
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const linhas = [['Data', 'Nome', 'E-mail', 'WhatsApp', 'Aceitou e-mail', 'Segmento', 'Aba', 'Motivos', 'Dúvidas', 'Status']]
    .concat(leads.map(l => [
      Utilities.formatDate(new Date(l.created_at), RELATORIO.FUSO, 'dd/MM/yyyy HH:mm'),
      l.nome, l.email, l.whatsapp || '', l.aceite_emails ? 'sim' : 'não',
      l.segmento + ' · ' + (SEGMENTOS[l.segmento] || ''),
      l.investidor ? 'Investidores' : 'Não investe',
      motivos_(l), duvidas_(l), l.status || ''
    ]));
  return '﻿' + linhas.map(r => r.map(cel).join(';')).join('\r\n');   // ; e BOM: Excel em português abre certo
}
