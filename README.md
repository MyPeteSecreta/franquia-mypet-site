# MyPetShop (site da revenda My Pet & Me + Bio Florais)
Site estático, sem dependências. Teste local: `node serve.mjs` → http://localhost:4321.
- Produtos: `assets/produtos.js` (gerado dos feeds no ar em 05/12/2026; preço e preço de compra reconferidos em 08/12).
- Kits: `assets/kits.js` (sugestão de pedido, sem desconto).
- Pedido, cabeçalho e rodapé: `assets/app.js`.
- Imagens e vídeos: `assets/midia/` (lista dos nomes em `assets/midia/LEIA-ME.md`). Espaço vazio aparece listrado; a imagem entra sozinha quando o arquivo existir.
- Pendências (Luis, advogado, contador): `PENDENCIAS.md` / `PENDENCIAS.html`.
"Franquia" é só nome interno até o advogado revisar. Push, domínio e deploy: só o Luis.

## Publicação (preparada em 09/12/2026, sem push)
- Endereço final: https://mypetshop.net.br/ (sem www; o www redireciona, configurado na Vercel). Canonical, og:url e og:image apontam para lá.
- `robots.txt` e `sitemap.xml` (6 páginas + 8 linhas em `linha.html?l=`). Imagem de compartilhamento: `assets/midia/compartilhar-mypetshop.jpg` (1200×630).
- Vercel: Framework "Other", sem build, sem comando de instalar. `.vercelignore` deixa fora do ar PENDENCIAS, README, serve.mjs e LEIA-ME.
