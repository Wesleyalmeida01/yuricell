# Yuri Cell

Landing page da assistência técnica Yuri Cell, no José Walter, em Fortaleza.

## Desenvolvimento

Requisitos: Node.js e npm.

```sh
npm ci
npm run dev
```

## Verificações

```sh
npm test
npx playwright install chromium
npm run test:e2e
npx tsc --noEmit
npm run build
```

`npm run build` também verifica os limites de tamanho comprimido dos bundles JS e CSS.

## Publicação

O deploy é feito automaticamente no GitHub Pages após as verificações em pushes para
`main` ou `master`. Pull requests para essas branches executam as verificações sem publicar.
