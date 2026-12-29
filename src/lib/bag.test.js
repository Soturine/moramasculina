import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addItems, bagMessage, countItems, readBag, setQuantity } from './bag.js';
import { matches } from './search.js';

const shirt = { slug: 'camisa', size: 'M', quantity: 1 };

test('mesma peça e tamanho somam; outro tamanho é outra linha', () => {
  const bag = addItems([shirt], [shirt, { ...shirt, size: 'G' }]);
  assert.deepEqual(bag.map((b) => b.quantity), [2, 1]);
  assert.equal(countItems(bag), 3);
});

test('zero tira a peça e a quantidade tem limite', () => {
  assert.deepEqual(setQuantity([shirt], shirt, 0), []);
  assert.equal(setQuantity([shirt], shirt, 99)[0].quantity, 9);
});

test('a mensagem leva nome, tamanho e como receber, sem peça que saiu do site', () => {
  const text = bagMessage([shirt, { slug: 'calca', size: '?', quantity: 2 }, { slug: 'sumiu', size: '', quantity: 1 }], { camisa: 'Camisa jeans', calca: 'Calça' }, 'entrega');
  assert.match(text, /• 1x Camisa jeans \(tamanho M\)\n• 2x Calça \(não sei o tamanho, me ajude\)\n\n/);
  assert.match(text, /entrega/);
  assert.doesNotMatch(text, /undefined/);
  assert.match(bagMessage([shirt], { camisa: 'C' }, 'retirar'), /buscar na loja/);
});

test('sacola estragada começa vazia', () => {
  for (const raw of [null, '', '{', '7', '{"a":1}', '[null,{}]']) assert.deepEqual(readBag(raw), []);
  assert.deepEqual(readBag('[{"slug":"camisa","size":"M","quantity":-2}]'), [shirt]);
});

test('a busca perdoa acento, plural e ordem das palavras', () => {
  assert.ok(matches('Calça jeans escura Calças', 'JEANS calcas'));
  assert.ok(matches('Tricô verde-claro', 'trico'));
  assert.ok(!matches('Terno azul', 'camisa'));
});
