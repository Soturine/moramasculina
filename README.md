# Mora Modas Masculina

**[Abrir o site de demonstração](https://soturine.github.io/moramasculina/)**

![Passeio pelo site no computador](docs/imagens/computador.gif)

<table>
  <tr>
    <td><img src="docs/imagens/celular.gif" width="230" alt="Passeio pelo site no celular"></td>
    <td><img src="docs/imagens/celular-inicio.jpg" width="230" alt="Início, no celular"></td>
    <td><img src="docs/imagens/celular-peca.jpg" width="230" alt="Uma peça, no celular"></td>
    <td><img src="docs/imagens/celular-kit.jpg" width="230" alt="Monte o kit, no celular"></td>
  </tr>
</table>

<details>
<summary>Mais telas no computador</summary>

![Início](docs/imagens/computador-inicio.jpg)

![Todas as peças](docs/imagens/computador-pecas.jpg)

![Monte o kit](docs/imagens/computador-kit.jpg)

![A loja](docs/imagens/computador-loja.jpg)

</details>

> Demonstração: peças e parte das fotos são exemplos. O botão do WhatsApp abre uma conversa de verdade com a loja.

Site da loja: a pessoa escolhe as peças, diz o tamanho e manda a lista pronta
para o WhatsApp da loja. Não há pagamento no site.

## Rodar

```bash
npm install
npm run dev      # abre o site no computador
npm test         # confere sacola, busca e horário
npm run build    # gera a versão para publicar em dist/
```

## O que a loja muda

Tudo fica em `src/data/storeData.js`.

- **Peça:** copie uma linha de `products`, troque nome, categoria, foto e
  descrição da foto. Preço em reais, ou `null` para "Consulte o valor".
- **Foto:** ponha o arquivo em `public/images/`, em pé (4 por 5), com 1000
  pixels de largura. Se cortar errado, ajuste `focus`.
- **Monte o kit:** `layer: 'cima'`, `'baixo'` ou `'fim'` põe a peça no kit.
- **Horário:** lista `hours`, de domingo a sábado. O aviso "Aberta agora" usa o
  relógio de Jacareí. Veio da ficha da loja no Google: confirme com a loja.
- **Contato:** telefone, WhatsApp, endereço e Instagram em `business`.

As peças de hoje são exemplos. A origem de cada foto está em
[public/images/CREDITOS.md](public/images/CREDITOS.md).

## Publicar

`npm run pagina` monta a demonstração do GitHub Pages em `pagina/`. O conteúdo
dessa pasta vai para a branch `pagina`. Ela pede para não aparecer no Google.

Em outro lugar: O servidor precisa devolver `index.html` para qualquer endereço do site, porque
cada peça tem o seu. Na Netlify: arquivo `_redirects` com
`/* /index.html 200`. Na Vercel: `rewrites` para `/index.html`.

O letreiro MORA (`src/components/Logo.jsx`) foi contornado da parede da loja.
Se houver o arquivo original do logotipo, use-o no lugar.

---

## História: recuperação do preview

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
