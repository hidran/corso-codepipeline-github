# corso-codepipeline-github

Sito di esempio del corso *AWS per Sviluppatori Web*: CodePipeline (V2) prende il codice da GitHub tramite
AWS CodeConnections, CodeBuild esegue `npm ci` e `npm run build` (Node.js 24, `buildspec.yml`) e il deploy pubblica
`dist/` in un bucket S3 configurato come sito statico.

```bash
npm ci
npm run dev
```
