# Podcastr · NLW 05

**Next.js · TypeScript · React**

Player de podcasts desenvolvido no percurso da Rocketseat. A página inicial e os detalhes dos episódios compartilham o estado de reprodução via contexto do React.

## Por onde começar

- [src/contexts/PlayerContext.tsx](./src/contexts/PlayerContext.tsx)
- [src/pages/episodes/[slug].tsx](./src/pages/episodes/[slug].tsx)
- [src/utils/convertDurationToTimeString.ts](./src/utils/convertDurationToTimeString.ts)
- [server.json](./server.json)

## Execução local

```bash
yarn install
yarn server
# Em outro terminal
yarn dev
```

## Como conferir

Com o JSON Server na porta 3333, abra `http://localhost:3000` e compare a duração na lista e nos detalhes. O áudio depende das URLs dos arquivos. Em sistemas sensíveis a maiúsculas, confira as pastas `Header` e `header` antes de editar.

## Créditos

Projeto educacional da [Rocketseat](https://www.rocketseat.com.br/) durante a NLW 05. Consulte o [layout no Figma](https://www.figma.com/file/UwFEntsHpHYJlHNQAQr4gA/Podcastr/duplicate). O material original informa licença MIT.
