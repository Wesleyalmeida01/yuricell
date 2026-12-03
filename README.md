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
npx tsc --noEmit
npm run build
```

## Publicação

O deploy é feito automaticamente no GitHub Pages quando há um push para a branch
`main`. O workflow gera o site estático na pasta `dist`.
