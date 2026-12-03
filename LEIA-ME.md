# Ficha D&D 5e — como publicar no GitHub Pages

Esta pasta é o site completo. Não precisa instalar nada: é só subir os arquivos.

```
index.html              a ficha (tudo embutido)
manifest.webmanifest    nome e ícone do app no celular
sw.js                   faz a ficha abrir sem internet depois do primeiro acesso
icons/                  ícones do app
.nojekyll               avisa o GitHub para servir os arquivos como estão
```

## Publicar pela primeira vez (pelo site do GitHub, sem programas)

1. Entre em github.com e clique em **New repository**.
2. Dê um nome, por exemplo `ficha-dnd5e`. O link final será `https://SEU-USUARIO.github.io/ficha-dnd5e/`.
3. Marque **Public** (no plano grátis, o GitHub Pages só funciona com repositório público) e clique em **Create repository**.
4. Na página do repositório, clique em **uploading an existing file** (ou **Add file → Upload files**).
5. Arraste **todo o conteúdo desta pasta** (o `index.html`, o `manifest.webmanifest`, o `sw.js`, a pasta `icons` e o `.nojekyll`) e clique em **Commit changes**.
   - O `.nojekyll` começa com ponto e pode estar oculto. Se não conseguir enviá-lo, tudo bem: o site funciona sem ele.
6. Vá em **Settings → Pages**. Em **Branch**, escolha `main` e a pasta `/ (root)` e clique em **Save**.
7. Espere de 1 a 2 minutos e abra o link `https://SEU-USUARIO.github.io/ficha-dnd5e/`.

## Instalar no celular

- **Android (Chrome):** abra o link → menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone (Safari):** abra o link → botão **Compartilhar** → **Adicionar à Tela de Início**.

Depois do primeiro acesso, a ficha abre mesmo sem internet. Só o "Importar PDF" precisa de conexão.

## Atualizar para uma versão nova

1. No repositório, use **Add file → Upload files** e envie o `index.html` novo. Ele substitui o antigo.
2. Abra o `sw.js` no GitHub, clique no lápis e troque o número da linha `const CACHE = 'ficha-dnd5e-...'` por qualquer outro (por exemplo, a data de hoje). Salve com **Commit changes**.
3. Nos celulares, a versão nova aparece na segunda vez que a ficha for aberta com internet.

## Importante sobre os dados

- Cada pessoa tem os **próprios dados, salvos no navegador do próprio aparelho**. O que um jogador preenche no celular dele não aparece no seu PC.
- Para levar uma ficha de um aparelho a outro: menu **⋯ → Exportar ficha (JSON)** num aparelho e **Importar ficha (JSON)** no outro. O Mestre e as criaturas próprias também têm exportar/importar.
- Apagar os dados do navegador ou "limpar dados do site" apaga as fichas. Faça backups em JSON de vez em quando.
- Os dados de quem abre pelo link do GitHub ficam separados dos dados de quem abre o arquivo `index.html` direto do computador.

## Atenção: repositório público

Repositório público significa que qualquer pessoa pode ver os arquivos, inclusive o texto do bestiário, que vem do Manual dos Monstros (material com direitos autorais). Para uso entre amigos isso costuma passar despercebido, mas não divulgue o link publicamente. Se quiser algo mais reservado, publique no Netlify (netlify.com/drop: arraste esta pasta e receba um link, sem expor o código).
