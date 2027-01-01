import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchPieces, toProducts } from './moraCatalog.js';

const piece = (slug, extra = {}) => ({
  slug,
  name: slug,
  description: '',
  category: 'Camisetas',
  department: 'Masculino',
  featured: false,
  new: false,
  bestSeller: false,
  options: [{ id: `${slug}-1`, attributes: { tamanho: 'M' }, priceCents: '4990', available: true }],
  images: [{ id: `f-${slug}`, alt: 'De frente' }],
  ...extra,
});

test('mostra só o tamanho e a cor que há, em ordem de arara', () => {
  const option = (cor, tamanho, priceCents, available = true) => ({ id: cor + tamanho, attributes: { cor, tamanho }, priceCents, available });
  const { products, categories } = toProducts([piece('camisa', { new: true, options: [option('Azul', 'G', '7000'), option('Preto', 'P', '5000'), option('Azul', 'M', '100', false)] })], 'https://mora.example');
  assert.deepEqual(products[0].sizes, ['P, Preto', 'G, Azul']);
  assert.equal(products[0].price, 50);
  assert.equal(products[0].priceVaries, true);
  assert.equal(products[0].layer, 'cima');
  assert.equal(products[0].photo, 'https://mora.example/foto/f-camisa?w=800');
  assert.equal(products[0].new, true);
  assert.deepEqual(categories, [{ id: 'camisetas', name: 'Camisetas', sizes: [] }]);
});

test('o botão abre a foto da cor dele, e a página diz a cor da foto', () => {
  const option = (cor, tamanho) => ({ id: cor + tamanho, attributes: { cor, tamanho }, priceCents: '100', available: true });
  const images = [{ id: 'a', alt: '', color: 'Preto' }, { id: 'b', alt: 'De costas', color: 'Azul' }];
  const [p] = toProducts([piece('camisa', { images, options: [option('Azul', 'M'), option('Preto', 'M'), option('Cinza', 'M')] })], '').products;
  assert.deepEqual([p.photo, p.color], ['/foto/a?w=800', 'Preto']);
  assert.deepEqual(p.shots['M, Azul'], { photo: '/foto/b?w=800', alt: 'De costas', color: 'Azul' });
  assert.equal(p.shots['M, Cinza'], undefined);
});

test('composição e medidas vêm da ficha; ficha vazia, estranha ou ausente não derruba a peça', () => {
  const sheet = { composition: '100% algodão', measuresOf: 'garment', measures: [{ size: 'P', values: { length: 700, bust: 515 } }, { size: 'M', values: { bust: 540 } }] };
  const { products } = toProducts([piece('cheia', { sheet }), piece('vazia', { sheet: { composition: '', measuresOf: 'garment', measures: [] } }), piece('estranha', { sheet: { measures: 3 } }), piece('antiga')], '');
  assert.equal(products[0].composition, '100% algodão');
  assert.deepEqual(products[0].sizeTable, { body: false, columns: ['Busto', 'Comprimento'], rows: [{ size: 'P', cells: ['51,5', '70'] }, { size: 'M', cells: ['54', ''] }] });
  assert.deepEqual(products.slice(1).map((p) => [p.slug, p.composition, p.sizeTable]), [['vazia', '', undefined], ['estranha', '', undefined], ['antiga', '', undefined]]);
});

test('cor única não aparece no botão e acessório de tamanho único não pergunta', () => {
  const one = (attributes) => [{ id: 'a', attributes, priceCents: '100', available: true }];
  const { products } = toProducts([piece('calca', { category: 'Calças', options: one({ cor: 'Preto', tamanho: '42' }) }), piece('bone', { category: 'Bonés', options: one({ cor: 'Azul' }) }), piece('meia', { category: 'Meias', options: one({ tamanho: 'U' }) })], '');
  assert.deepEqual(products.map((p) => [p.sizes, p.layer]), [[['42'], 'baixo'], [[], 'fim'], [[], undefined]]);
});

test('esgotada, sem foto ou quebrada fica de fora sem derrubar as outras', () => {
  const sold = [{ id: 'a', attributes: {}, priceCents: '100', available: false }];
  assert.deepEqual(toProducts([piece('vendida', { options: sold }), piece('sem-foto', { images: [] }), { slug: 'x' }, null, piece('boa')], '').products.map((p) => p.slug), ['boa']);
});

test('lê todas as páginas e avisa quando o Mora não responde', async () => {
  const asked = [];
  const get = async (url) => {
    asked.push(url);
    return Response.json(url.includes('after') ? { pieces: [piece('dois')], next: '' } : { pieces: [piece('um')], next: '9.um' });
  };
  assert.deepEqual((await fetchPieces('https://mora.example/', get)).map((p) => p.slug), ['um', 'dois']);
  assert.deepEqual(asked, ['https://mora.example/catalogo.json', 'https://mora.example/catalogo.json?after=9.um']);
  await assert.rejects(fetchPieces('https://mora.example', async () => new Response('', { status: 503 })), /503/);
});
