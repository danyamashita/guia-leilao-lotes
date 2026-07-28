# Guia rápido do leilão

Página responsiva com 13 lotes selecionados do leilão Lance Total, incluindo fotos, preços consultados, tetos recomendados, totais consolidados e links diretos para cada lote.

## Publicação

- GitHub Pages: `https://danyamashita.github.io/guia-leilao-lotes/`
- Sites: `https://guia-leilao-lotes.dan848040.chatgpt.site`

O workflow `.github/workflows/pages.yml` recompila e publica automaticamente a branch `main` no GitHub Pages.

## Desenvolvimento local

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

Para conferir a exportação estática usada no GitHub Pages:

```bash
GITHUB_ACTIONS=true npm run build:pages
```
