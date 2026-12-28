# KATODE STUDIO

Site oficial do estúdio independente de games **Katode Studio** (Brasília, DF), apresentando os jogos jogáveis direto no navegador:

- **Entre Quadras** — Brasília inteira (128 km²) em mundo aberto 3D, WebGL offline, história falada em 10 páginas e 8 circuitos georreferenciados (`https://turbo-vale.vercel.app`)
- **PixelGaia** — Simulador planetário 16-bit (god game) com clima celular, evolução procedural, Árvore da Vida, impérios e era espacial (`https://pixelgaia.vercel.app`)

## Recursos do site

- Identidade visual completa **Katode Studio** (monograma K, monitor CRT, fita cassete, selo `DIRECTIVE // TOURNAMENT`, fita `100M VOLTAGE`, carimbo `MADE BY KATODE`).
- **3 modos de sinal CRT** baseados nas variações da marca: `CRT` (Laranja Catódico), `P31` (Fósforo Verde) e `INK` (Papel Técnico) — trocáveis pela barra superior ou pela tecla `M`.
- **Capa interativa 3D em 3 camadas** do Entre Quadras com paralaxe pelo ponteiro, holofote do helicóptero, giroflex e pétalas de ipê-roxo + galeria de mapas/circuitos reais.
- **Linha do tempo Memórias de Gaia** em Full HD para o PixelGaia com seletor de eras e autoplay.
- **Monitor CRT em tela cheia** ("Abrir no monitor CRT") para testar qualquer um dos jogos direto dentro do site.
- **Katode Deck**: toca-fitas interativo com sintetizador Web Audio API (3 faixas) e osciloscópio ao vivo.

## Desenvolvimento e build

```bash
npm install
npm run dev      # servidor local com HMR
npm run build    # valida TypeScript e gera ./dist para deploy (Vercel / estático)
npm run preview  # pré-visualiza o build de produção
```
