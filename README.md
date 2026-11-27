# API de Comentários (Vercel + JSONBin)

## Como usar
1. Envie os arquivos `package.json` e `api/comment.js` para um novo repositório no GitHub (ex.: `sitecs-api`).
2. Entre na Vercel, importe esse repositório e vá em **Settings > Environment Variables**.
3. Crie estas variáveis:
   - `JSONBIN_MASTER_KEY`: sua chave secreta do JSONBin.io
   - `JSONBIN_BIN_ID`: `6b08facf3957a11c13b5d4e8`
   - `ALLOWED_ORIGIN`: `https://dokka9.github.io` (ou `*` se quiser liberar qualquer origem)
4. Faça o deploy na Vercel e copie a URL gerada, por exemplo:
   `https://SEU-PROJETO.vercel.app/api/comment`
5. Coloque essa URL no `index.html` do seu site (`dokka9/sitecs`) e publique no GitHub Pages.
