# Preciso declarar o IR?

Quiz gratuito da @leticiainveste: diz se a pessoa é obrigada a declarar o IR em 2027 (sobre 2026) e capta leads no Supabase. Site em arquivo único (`docs/index.html`, sem build), publicado pelo GitHub Pages a partir de `main`, pasta `/docs`, banco em `supabase_setup.sql`, resumo diário de leads em `relatorio_leads.gs`, guia em `LEIA-ME.md`.

## Regra principal

O **mapa do fluxo** e as **telas de referência** descritos aqui devem ser **seguidos à risca**: textos, ordem, cores, componentes e lógica.

- Não reescreva textos, não mude o layout e não crie telas, perguntas ou resultados que não estejam aqui sem pedir autorização.
- Se o código divergir deste arquivo, este arquivo vale. Mesmo assim, avise antes de alterar.
- Se este arquivo se contradisser ou não cobrir um caso, **pergunte**. Não escolha sozinho.

## Mapa do fluxo

Abertura → 10 perguntas → Captura (nome, e-mail, WhatsApp opcional, aceite) → Veredito na tela → E-mail (A, C e D) e planilha com aba **Investidores** e aba **Não investe**.

### Perguntas e regras

| # | Tema | Pergunta | Regra |
|---|---|---|---|
| 1 | Bolsa | "Em 2026, você comprou ou vendeu alguma coisa na bolsa? (ações, FIIs, ETFs, BDRs, opções, futuro)" | Não → 2. Sim → 1a a 1e |
| 1a | Vendas | Vendas acima de R$ 40 mil | Obriga |
| 1b | FII e outros | FII, ETF, BDR, opção ou futuro com lucro | Obriga |
| 1c | Day trade | Day trade com lucro | Obriga |
| 1d | Ações no mês | Mais de R$ 20 mil em ações no mês, com lucro | Obriga |
| 1e | Prejuízo | Teve prejuízo | Vale declarar (não obriga) |
| 2 | Exterior | "Tem investimento fora do Brasil que rendeu em 2026, ou com perda que quer abater? (Avenue, Nomad, ações lá fora, cripto em corretora estrangeira)" | Sim obriga |
| 3 | Rendimentos tributáveis | "Salário, pró-labore, aluguel, aposentadoria ou pensão passaram de R$ 35.584 em 2026?" | Sim obriga |
| 4 | Isentos e na fonte | "Rendimentos isentos ou já descontados na fonte passaram de R$ 200 mil? (dividendos, LCI, LCA, poupança, CDB, JCP, FGTS, herança)" | Sim obriga |
| 5 | Ganho de capital | "Vendeu algum bem com lucro sujeito a imposto? (imóvel, carro, cripto)" | Sim obriga |
| 6 | Patrimônio | "Tudo que era seu em 31/12/2026 passava de R$ 800 mil?" | Sim obriga |
| 7 | Rural | "Teve atividade rural em 2026?" → 7a: "receita bruta acima de R$ 177.920 ou prejuízo a compensar?" | Sim na 7a obriga |
| 8 | Imóvel em 180 dias | "Vendeu imóvel residencial e comprou outro em até 180 dias pra não pagar imposto?" | Sim obriga |
| 9 | Mudou pro Brasil | "Passou a morar no Brasil em 2026 e estava aqui em 31/12? (vale pra brasileiro que voltou)" | Sim obriga |
| 10 | Offshore ou trust | "Tem empresa no exterior ou trust?" | Sim obriga |

Os valores de corte são os da declaração de 2026 e precisam ficar **editáveis** (`CONFIG.CORTES`) para troca quando a Receita publicar as regras de 2027 (as de 2026 saíram em março).

### Resultados

| Segmento | Condição | Tela | E-mail | Planilha |
|---|---|---|---|---|
| **A** | Obrigado e mexeu na bolsa | "Vai declarar", com os motivos | Passo a passo + cupom do Grana | Investidores (lead qualificado) |
| **B** | Obrigado, sem bolsa | "Vai declarar", só na tela (tela 06b) | **Não envia** | Não investe (dados e respostas salvos) |
| **C** | Nada obriga, mas teve prejuízo (1e) | Explica a compensação de prejuízo (tela 08) | Passo a passo para declarar o prejuízo | não definida no mapa |
| **D** | Nada obriga e sem prejuízo | "Tá liberado", com o aviso "mas ó" da restituição (tela 07) | Curto, com convite para seguir | não definida no mapa |

**O Grana só aparece no e-mail.** Nunca no site.

## Identidade visual

- Cores: fundo `#FAF8F5`, tinta `#17130F`, cinza `#6B625A`, azul `#2B4BDB`, amarelo `#FFD84D`, laranja `#FF6B3D`, vinho `#8C1F2E`.
- Fontes: **Outfit** (títulos, extrabold) e **Montserrat** (texto).
- **Logo: o leão** (troca pedida pelo dono do projeto em 29/11/2026; o sol com "?" saiu). No cabeçalho e na captura, leão escuro num círculo amarelo (`logo()`). Nas aberturas e no cartão "Vai declarar", leão amarelo sem círculo (`leao()`), inteiro, no canto superior direito. Onde as telas abaixo falam em sol, vale o leão.
- **Cantos e sombras** (aprovado pelo dono do projeto em 29/11/2026): cantos discretos (10 px em opções, caixas e campos; 14 px nos cartões grandes), borda fina e sem sombra. Pílula só nos botões azuis principais; "Voltar", "Entendi" e "@leticiainveste" têm 10 px.
- **Sem selos em pílula nem maiúsculas** (29/11/2026): "IR 2027 · seu 2026", "Resultado", "Traduz aí", "Exemplo" e "Eu vou te perguntar sobre" são texto simples. "Pegadinha" e "Mas ó" usam marca-texto. Onde as telas abaixo falam em selo, vale isto.
- **"Quem precisa declarar"** (29/11/2026): lista com linhas, sem cartões, com os valores no marca-texto. No computador, regra à esquerda e detalhe à direita.
- **Sem ícones decorativos** (pedido do dono do projeto em 29/11/2026): nada de ícones em quadrados arredondados. Onde uma lista precisa de marcador, usar o triângulo laranja. Ficam só a seta dos botões e o visto das caixinhas. As menções a ícones nas telas abaixo não valem mais.
- Palavras-chave dos títulos com marca-texto amarelo.
- Referências: celular com 390 px de largura; computador com 1440 × 900.

## Telas de referência

Textos entre aspas são literais. "Ana" é o primeiro nome de quem respondeu.

### Cabeçalho
- Celular: logo, "Preciso declarar o IR?" e "@leticiainveste" em cinza.
- Computador: logo e nome à esquerda; "Quem precisa declarar" e "Perguntas frequentes" no centro exato da tela; botão azul "@leticiainveste" à direita (centralização pedida em 29/11/2026).

### Abertura no celular
1. Cartão preto arredondado, com o sol grande cortado no canto superior direito: selo amarelo "IR 2027 · SEU 2026", título branco "Preciso declarar o IR?" e subtítulo amarelo "Descobre se o Leão vai tá te esperando em 2027".
2. "Menino, todo ano é a mesma dúvida. Responde umas perguntinhas sobre o seu 2026 que eu te falo se o Leão vai te chamar. Sem juridiquês, prometo."
3. Três cartões lado a lado: "o que você ganhou" (dinheiro, amarelo), "o que fez na bolsa" (barras, azul), "o que você tem" (casa, pêssego).
4. Botão azul de largura total "Bora descobrir →".
5. Centralizado: "Não sou contadora. É uma orientação com as regras que a Receita usou em 2026. Quando sair a de 2027, eu atualizo aqui."

### Abertura no computador
Duas colunas.
- Esquerda: selo "IR 2027 · SEU 2026"; título; subtítulo com marca-texto; "Menino, todo ano é a mesma dúvida. Responde umas perguntinhas sobre o seu 2026 que eu te falo se você é obrigado a declarar. Sem juridiquês, prometo."; botão "Bora descobrir →" com "grátis · resultado na hora"; o aviso "Não sou contadora…"; "Atualizado em 27/11/2026" e "Role pra ver quem precisa declarar o IR em 2027 ↓".
- Direita: cartão preto com o sol no canto, rótulo "EU VOU TE PERGUNTAR SOBRE" e três cartões brancos:
  - "O que você ganhou" / "salário, aluguel, aposentadoria"
  - "O que você fez na bolsa" / "vendas, lucro, prejuízo, exterior"
  - "O que você tem" / "bens, imóveis, patrimônio"

### Pergunta (modelo)
- Barra de progresso azul com "n de 10". As subperguntas mantêm o número da principal e mostram a parte (vendas na bolsa é "1 de 10 · parte 2 de 6"); a barra avança a cada tela (pedido do dono do projeto em 30/11/2026, para não parecer travado).
- Opções: ícone, título, subtítulo e marcador à direita. Selecionada: borda azul e fundo azul claro.
- Celular: botões fixos embaixo, "Voltar" (bege) e "Próxima →" (azul).
- Computador: conteúdo mais estreito que o cabeçalho; barra de progresso só sobre a coluna da pergunta; "Traduz aí" em cartão fixo à direita.

### Rendimentos (3 de 10)
- Título: "Somando o ano todo, quanto entrou de **salário, pró-labore, aluguel** ou aposentadoria em 2026?" (negrito = marca-texto).
- "Até R$ 35.584" / "uns R$ 2.965 por mês, ou menos"
- "Mais que isso" / "passou um tico já conta"
- "Não faço ideia" / "tranquilo, te explico"
- Caixa amarela: "**Psiu:** tá tudo no informe de rendimentos que a empresa te manda em fevereiro."
- Link com ícone de **livro**: "Traduz aí: o que é rendimento tributável?"

### Vendas na bolsa (1 de 10)
- Título: "Somando todas as suas **vendas** na bolsa em 2026, passou de R$ 40 mil?"
- "Passou" / "mesmo que eu tenha tido prejuízo" (barras crescentes, azul)
- "Não passou" (barras decrescentes, amarelo)
- "Só comprei, não vendi nada" (carrinho, pêssego)
- "Não sei" / "te ajudo a calcular" (interrogação, cinza)
- Computador: opções em grade 2 × 2.

### "Traduz aí"
No celular é uma folha que sobe de baixo, com puxador e fundo escurecido.
- Selo "TRADUZ AÍ", título "Volume de vendas".
- "É a soma de tudo que você **vendeu**, não o seu lucro."
- "março R$ 25 mil + outubro R$ 20 mil = vendas no ano R$ 45 mil" (no computador o rótulo é "no ano").
- Selo laranja "PEGADINHA": "Passou de R$ 40 mil com prejuízo? Declara igual."
- Botão preto "Entendi".

### Última pergunta (10 de 10)
- "Última: rolou alguma dessas em 2026?" (sem marca-texto) e "Pode marcar mais de uma". Marcadores quadrados.
  - "Vendi imóvel, carro ou outro bem com lucro" (casa, pêssego)
  - "Recebi mais de R$ 200 mil isentos ou já descontados na fonte" / "dividendos, LCI, poupança, FGTS, herança" (dinheiro, amarelo)
  - "Tive receita rural acima de R$ 177.920" (planta, verde)
  - "Vim morar no Brasil" (avião, azul)
  - "Nenhuma dessas" (X, cinza)
- Link: "Traduz aí: o que é rendimento isento?"
- Botões "Voltar" e "Ver resultado →".

### Captura
- Progresso cheio com "pronto!". Logo grande centralizado.
- "Seu resultado tá **quase pronto**"
- "Deixa seu nome e e-mail que eu libero o seu resultado agorinha."
- Campos: "Seu nome", "Seu melhor e-mail", "WhatsApp (se quiser)" com exemplo "(21) 9 0000-0000".
- Caixa: "Topo receber e-mails da Lê sobre bolsa e IR. Dá pra sair quando quiser, sem drama." Começa desmarcada (LGPD); a referência a mostra já preenchida.
- Botão "Ver meu resultado →" embaixo.

### Resultados
Cartão colorido no topo com selo "RESULTADO". No celular, as ações ficam no rodapé da tela.

**A e B** (cartão vinho)
- Leãozinho no canto superior direito do cartão.
- "Vai declarar" / "Ana, o Leão tá te esperando em 2027."
- "Foi por causa disso aqui, ó:" seguido da lista de motivos com ícones. Exemplos: "Suas vendas na bolsa passaram de R$ 40 mil", "Você vendeu um bem com lucro", "Seus rendimentos passaram de R$ 35.584 no ano".
- Só A (caixa amarela, presente): "Seu resultado **e um presentinho** foram enviados pro seu e-mail. Corre lá ver!"
- Só B (caixa amarela, lâmpada): "**Anota aí:** o prazo costuma ir de março a maio. Vai separando o informe de rendimentos e os recibos de saúde e educação."
- Botão "Mandar pra quem tá na dúvida" e link "Seguir @leticiainveste pra lembrar do prazo".

**C** (cartão amarelo)
- "Não é obrigado, mas vale declarar" / "Ana, o Leão não tá te esperando. Mas o seu prejuízo na bolsa pode virar desconto no imposto lá na frente."
- "Prejuízo na bolsa não some: dá pra **abater do lucro dos próximos anos** e pagar menos imposto. Só que, pra isso, ele precisa estar registrado na sua declaração."
- "EXEMPLO": "2026: prejuízo R$ 3 mil → 2027: lucro R$ 5 mil → imposto só sobre R$ 2 mil"
- "PEGADINHA": "Prejuízo de day trade só abate lucro de day trade. E o de FII, só lucro de FII."
- "Te mandei no e-mail o passo a passo pra declarar o prejuízo do jeito certo."
- Botão "Mandar pra quem tá na dúvida" e link "Seguir @leticiainveste".

**D** (cartão azul)
- "Tá liberado" / "Ufa! Pelo que você me contou, você não é obrigado a declarar."
- Caixa pêssego, selo "MAS Ó": "Se teve imposto descontado do seu salário em 2026, declarar mesmo assim pode te devolver uma parte. É a famosa restituição, e vale dar uma olhada."
- "E se o seu 2026 ainda vai mudar até dezembro, volta aqui e refaz."
- Botão "Seguir @leticiainveste" e link "Refazer o teste".

## Como as contradições foram resolvidas (28/11/2026)

1. **Última pergunta:** vale o mapa, com 10 perguntas separadas, para nenhuma regra sumir. A 10ª usa o estilo da tela "10 de 10" ("Última: tem empresa no exterior ou trust?" e botão "Ver resultado"). A lista de marcar várias não é usada.
2. **Texto da abertura:** cada largura segue a sua tela (celular: "se o Leão vai te chamar"; computador: "se você é obrigado a declarar").
3. **Pergunta 3:** segue a tela, com três opções.
4. **Exemplo do "Traduz aí":** "vendas no ano" no celular, "no ano" no computador.

## Exceções ao roteiro

- **Leãozinho** (pedido pelo dono do projeto): aparece no canto do cartão "Vai declarar" (A e B), em amarelo `#FFD84D`. O desenho é o do Oráculo do IR (grana.capital, do dono e do sócio), sem o nome, o logo ou o link do Grana. Fica na função `leao()` do `docs/index.html`, com cópia em `leao.svg`.
- A promessa de e-mail só aparece para quem marcou a caixa. As telas mostram apenas o caso marcado.
- Com `EMAIL_AUTOMATICO: false`, os textos dizem "Já já te mando…", porque o envio ainda não existe. Os textos das telas valem quando for `true`.
- A FAQ explica que e-mail só vai para quem marcar a caixa.
- Quem responde "não sei" e não bate em nenhuma regra cai em C ou D, com a caixa "Ficou em dúvida em" (o mapa não cobre esse caso).

## Pendências (perguntar antes de mexer)

- Resultado correto para respostas "não sei".
- Aba da planilha para C e D (hoje: Investidores se mexeu na bolsa).
- B com investimento no exterior vai para "Não investe", como diz o mapa. Confirmar.
- A tela de captura não tem botão "Voltar" nem aviso de privacidade.
- E-mails de A, C e D e o cupom do Grana ainda não são enviados.
- Regras de 2027: a Receita ainda não publicou.

Ao resolver um item, atualize ou apague a linha correspondente.

## Resumo diário de leads (18/12/2026)

E-mail interno para a chefe com os leads do quiz. Não é o e-mail para quem respondeu (A, C e D), que continua pendente.

- Código em `relatorio_leads.gs`. Roda no Google Apps Script, projeto "Leads quiz IR", na conta Google do dono do projeto. Passo a passo na seção 8 do `LEIA-ME.md`.
- Sai todo dia às 2h da manhã (Brasília), com os leads que entraram desde o último envio: contagem por segmento, tabela separada em Investidores e Não investe, e CSV anexo. Em dia sem lead, sai do mesmo jeito avisando "Nenhum lead novo" (`MANDA_SEM_LEADS: true`).
- A cópia do repositório deixa `EMAIL_CHEFE` vazio de propósito: o destinatário só fica na cópia do Apps Script. Mudanças no script precisam ser feitas nos dois lugares.
- A chave secreta do Supabase fica só nas Propriedades do script (`SUPABASE_SECRET_KEY`), nunca no repositório.
- O plano grátis do Supabase pausa o projeto após 7 dias sem atividade, e pausado o site não grava leads (aconteceu em 12/2026). A consulta diária do resumo serve também para manter o projeto ativo. Se o resumo falhar com erro de DNS ou 5xx, confira primeiro se o projeto pausou.

## Cuidados

- Mantenha o aviso "Não sou contadora".
- **Push na `main` publica o site** (https://bernardop-d.github.io/preciso-declarar-ir/). Trabalhe em outra branch e só junte quando for para o ar.
- O repositório é público. Só ponha em `docs/` o que pode aparecer no site.
- A chave publicável do Supabase pode ficar no site; a `service_role` nunca.
- Rode `supabase_setup.sql` no Supabase antes de publicar mudanças que dependam do banco.
- Terminar o quiz com o banco configurado grava um lead real. Para testar, esvazie `SUPABASE_URL` e `SUPABASE_ANON_KEY` numa cópia.
