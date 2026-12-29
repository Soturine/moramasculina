# História do projeto

Como o site foi recuperado antes de ser refeito. O que vale hoje está no [README](../README.md).

## Recuperação do preview

Este projeto foi reconstruído a partir do source map público `static/js/bundle.js.map`
do preview fornecido na conversa.

### O que foi recuperado

O source map continha `sourcesContent` para os arquivos do app, incluindo:

- `src/App.js`
- `src/components/CatalogView.js`
- `src/components/ContatoView.js`
- `src/components/HomeView.js`
- `src/components/Layout.js`
- `src/components/LookbookView.js`
- `src/components/NovidadesView.js`
- `src/components/ProductDetailView.js`
- `src/components/SobreView.js`
- `src/data/storeData.js`
- `src/index.js`
- CSS original embutido no source map do CSS Loader

Os arquivos originais recuperados estão em `recovery/original-src/`.

A raiz `src/` foi adaptada apenas o necessário para um scaffold Vite moderno
(os arquivos JSX foram renomeados de `.js` para `.jsx`). O conteúdo funcional foi preservado.

### Rodar localmente

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```

O resultado vai para `dist/`.

### Observações

- As 9 imagens editoriais temporárias já foram preservadas localmente em `public/images/`; substitua por fotos reais/autorizadas da loja antes da publicação oficial.
- O preview original tinha integrações/overlays específicos do ambiente Emergent. Eles não foram incluídos.
- `canonical` não foi definido no scaffold reconstruído porque deve apontar para o domínio final.
- Antes de produção, revise SEO, direitos de uso das imagens, links, dados comerciais e conteúdo demonstrativo.


### Atualização: assets locais recuperados

As 9 imagens editoriais/demonstrativas usadas pelo preview foram extraídas do HAR e agora estão em `public/images/`.
O código executável em `src/` foi atualizado para usar esses arquivos locais; portanto, a reprodução visual do site não depende mais de Unsplash/Pexels em tempo de execução.

O HAR original **não** está incluído neste repositório/ZIP por segurança. Guarde-o somente como backup privado.

Consulte `recovery/assets-manifest.json` para o mapeamento e hashes SHA-256 dos arquivos recuperados.

### Antes de publicar oficialmente

1. Substitua as imagens demonstrativas por fotos reais/autorizadas da loja e dos produtos.
2. Confirme o Instagram oficial e o horário de funcionamento.
3. Defina o domínio final e troque o `canonical`.
4. Crie um favicon/logo oficial.
5. Rode `npm install`, `npm run build` e valide as rotas no deploy.
6. Configure a hospedagem para fallback de SPA (`index.html`) nas rotas internas.
