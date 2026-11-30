# Preciso declarar o IR?

Quiz gratuito que diz se a pessoa é obrigada a declarar o IR em 2027 (com base nas regras de 2026) e capta leads num banco Supabase.

- `docs/index.html`: o site inteiro (arquivo único, sem build)
- `supabase_setup.sql`: tabela `leads`, segurança (só INSERT pelo site) e visões
- `LEIA-ME.md`: passo a passo de banco, publicação e conversão

Valores de corte e textos: bloco `CONFIG` no topo do `<script>` do `docs/index.html`.
A chave `sb_publishable_...` é pública por design; **nunca** commite a `service_role`.

Publicação: GitHub Pages, branch `main`, pasta `/docs`: https://bernardop-d.github.io/preciso-declarar-ir/
Tudo o que entra em `main` dentro de `docs/` vai para o ar. O repositório é público: os arquivos fora de `docs/` não aparecem no site, mas continuam visíveis no GitHub.
