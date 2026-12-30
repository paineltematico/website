# Histórico de Sessões — Painel Temático

Registo cronológico do trabalho feito, por sessão. A sessão mais recente fica no topo.
Cada entrada resume **o que mudou**, **porquê** e **o que ficou pendente** (sobretudo ações que só o dono pode fazer na Vercel / Supabase).

---

## Sessão — 2026-12-30 (topo em vídeo)

### Feito
- **Vídeo de topo da Quinta do Assento** — 20 segundos, sem som e em repetição, em `public/images/quinta-do-assento/`.
- **Topo dos projetos** — sombra mais leve por cima da imagem, em todos os projetos; a imagem de topo aparece enquanto o vídeo carrega.

### Pendente
- Associar o vídeo de topo ao projeto, para aparecer na página.

---

## Sessão — 2026-12-30 (imagens)

### Feito
- **Imagens da Quinta do Assento** — nove imagens (capa, topo e 01–07) em `public/images/quinta-do-assento/`.

### Pendente
- Associar as imagens ao projeto, para aparecerem na página.

---

## Sessão — 2026-12-30

### Feito
- **Filme da Quinta do Assento** — leitor e filme (1080p e 720p) em `public/embed/`.

### Pendente
- Acrescentar o endereço `/embed/quinta-do-assento.html` ao projeto, para a página o mostrar.

---

## Sessão — 2026-12-27

### Feito
- **Evolução da obra** — com várias fases na mesma data, a página mostrava a primeira (Merelim: 10 % em vez de 62 %). A ordem passa a desempatar pela percentagem.
- **Links dos projetos no WhatsApp** — a imagem de partilha passa a ser a versão reduzida pelo próprio site (menos de 500 KB); as originais têm até 3,5 MB e não apareciam. O nome da empresa deixa de vir repetido no título.
- **Página do imóvel** — por baixo do nome do responsável aparece "Painel Temático" em vez do perfil interno.
- **Timeline de Merelim** — quatro fases novas (até 88 %), gralhas corrigidas e datas reais nas fases antigas.
- **Evolução da obra** — a página mostra até 50 fases (eram 12) e a data passa a incluir o ano.

### Pendente
- Merelim: acrescentar as próximas fases à medida que a obra avança.

---

## Sessão — 2026-11-20

### Feito
- **Booklets de terrenos** (páginas estáticas em `public/booklets/`, `noindex`): `vale-s-cosme.html` (1 263 m², 2 moradias) e `escudeiros.html` (lote de 700 m², Rua do Hospital). 5 páginas A4 cada, na marca do site (escuro premium na capa, cream no interior, dourado só no preço, Cera Pro + Playfair). Botão "Guardar PDF" (impressão A4) e WhatsApp.
- Recursos em `public/booklets/assets/` (fotografias aéreas tratadas, planta de destaque, logótipos, Cera Pro).
- Nova página "Localização" em cada booklet: vista de satélite da envolvência (Google, com atribuição), coordenadas e botão "Abrir no Google Maps"; botão "Mapa" na barra.
- Publicado em produção: `/booklets/vale-s-cosme.html` e `/booklets/escudeiros.html`.
- Plano do assistente WhatsApp automático (Cloud API em coexistência + webhook na Vercel) escrito à parte, para fase seguinte.

### Pendente
- Confirmar o preço de Vale S. Cosme (125 000 €) antes de divulgar.
- Booklets dos imóveis do Idealista (Esporões e Balazar).

---

## Sessão — 2026-07-20

### Feito
- **Oportunidades com follow-up** (feature nova, super_admin) — pré-leads de venda/compra/arrendamento com orçamento, estimativa, documentos e fotos. Pipeline de 4 estados (Nova → Em análise → Convertida → Arquivada), timeline de atividades, lembrete por email + evento no Google Calendar, e conversão para **Lead** ou **Imóvel**.
  - SQL: `supabase-oportunidades.sql` (2 tabelas, RLS ativo sem políticas públicas).
  - Cron diário `oportunidades-followup` + `vercel.json`.
- **Dashboard** — alerta de follow-ups pendentes.
- **Admin mobile** — tabelas → cards responsivos; bottom-nav app-like fixa; cabeçalhos de detalhe compactados.
- **Upload HEIC** — fotos de iPhone (.heic/.heif) convertidas para JPEG no servidor (`heic-convert`, `runtime='nodejs'`); limite 10MB → 20MB.
- **Plantas** — passam a aceitar PDF além de imagens.
- **Preço de imóvel** — campo com separador de milhares, guarda exatamente o valor escrito (sem arredondamentos "…999€"). Corrigidos dois imóveis já afetados (404999→405000, 524999→525000).
- **Features extra** — email de boas-vindas ao lead; pesquisa + filtros colapsáveis em `/imoveis`; componente `Analytics` (GA4 + Meta Pixel, só carrega se os IDs existirem).
- **Branding** — favicon "p" da marca + imagem de partilha (OG).
- **Segurança** — password master desativada quando já existem utilizadores (obriga email + password). Confirmado que o Hugo tem login por email antes de ativar.
- **RLS** — corrigido GRANT de `select` ao role `anon` nas tabelas públicas (`supabase-fix-grants-anon.sql`); site público voltou a mostrar imóveis/projetos/blog.

### Pendente (só o dono pode fazer — sem acesso à Vercel)
- `CRON_SECRET` na Vercel (valor no `.env.local`) → redeploy, para os lembretes de oportunidades funcionarem.
- `NEXT_PUBLIC_GA_ID` e `NEXT_PUBLIC_META_PIXEL_ID` na Vercel quando houver IDs de Analytics.
- Carregar imóveis reais de Braga (estava a editar os demo).

---

<!-- Próximas sessões: adicionar acima desta linha, mantendo a mais recente no topo. -->
