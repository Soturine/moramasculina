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
npm test         # confere sacola, busca, horário e leitura do estoque
npm run build    # gera a versão para publicar em dist/
```

## De onde vêm as peças

O site tem dois modos, e a escolha é uma variável só.

| `VITE_MORA_URL` | O que aparece |
|---|---|
| Vazia, como hoje | As peças de exemplo de `src/data/storeData.js` |
| Endereço da vitrine da loja no Mora Core | As peças do estoque da loja |

Para ligar, copie `.env.example` para `.env.local`, preencha o endereço e rode
de novo. O endereço é público, não é senha.

O que muda na tela:

- Só aparece peça publicada no Mora, com foto aprovada e com pelo menos uma opção no estoque da loja.
- Só dá para escolher tamanho e cor que existem agora. Vendeu a última, no balcão ou no site, a peça some; entrou mais, ela volta.
- Preço, foto principal, "novo" e "mais vendidas" vêm do Mora. O site não calcula nada e não recebe a quantidade em estoque.
- Se o Mora não responder, o site avisa e mostra o WhatsApp. **Peça de exemplo nunca entra no lugar.**

A leitura pode ter até cerca de dois minutos. Por isso a loja ainda confirma pelo WhatsApp antes de separar: a sacola não reserva peça.

**Monte o kit.** Com o estoque ligado, o lugar da peça vem do nome da categoria:
camisas, camisetas, polos, moletons e jaquetas em cima; calças, bermudas e shorts
embaixo; acessórios e calçados no fim. Categoria com outro nome aparece na
vitrine, mas não no kit. A lista fica em `src/data/moraCatalog.js`.

**Situação.** A ligação foi testada no computador, com um Mora de teste e estoque
inventado. Para funcionar na internet, o Mora precisa estar em um servidor com
endereço próprio, o que ainda não existe. Até lá, o site publicado mostra os
exemplos.

## O que a loja muda sem o estoque ligado

Tudo fica em `src/data/storeData.js`. Horário e contato valem nos dois modos.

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

Em outro lugar, o servidor precisa devolver `index.html` para qualquer endereço do site, porque
cada peça tem o seu. Na Netlify: arquivo `_redirects` com
`/* /index.html 200`. Na Vercel: `rewrites` para `/index.html`.

O letreiro MORA (`src/components/Logo.jsx`) foi contornado da parede da loja.
Se houver o arquivo original do logotipo, use-o no lugar.

Como este projeto foi recuperado de uma prévia antiga: [docs/historia.md](docs/historia.md).
