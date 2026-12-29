import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../data/storeData.js';
import { openNow, weekLines } from './hours.js';

// Jacareí está três horas atrás de Greenwich.
const at = (text) => openNow(business.hours, new Date(`${text}:00-03:00`)).text;

test('diz se a loja está aberta pelo relógio de Jacareí', () => {
  assert.equal(at('2026-12-29T10:00'), 'Aberta agora, até as 18h');
  assert.equal(at('2026-12-29T08:59'), 'Abre hoje às 9h');
  assert.equal(at('2026-12-29T18:00'), 'Fechada agora. Abre amanhã às 9h');
  assert.equal(at('2027-01-02T16:59'), 'Aberta agora, até as 17h');
  assert.equal(at('2027-01-03T13:00'), 'Fechada agora. Abre amanhã às 9h');
});

test('pula os dias fechados e aguenta semana sem horário', () => {
  const hours = [null, ['09:30', '18:00'], null, null, null, null, ['09:00', '17:00']];
  assert.equal(openNow(hours, new Date('2026-12-29T10:00:00-03:00')).text, 'Fechada agora. Abre sábado às 9h');
  assert.equal(openNow(hours, new Date('2027-01-02T20:00:00-03:00')).text, 'Fechada agora. Abre segunda às 9h30');
  assert.equal(openNow(Array(7).fill(null)).text, '');
});

test('junta os dias com o mesmo horário', () => {
  assert.deepEqual(weekLines(business.hours), [
    ['Segunda a sexta', '9h às 18h'],
    ['Sábado', '9h às 17h'],
    ['Domingo', '9h às 13h'],
  ]);
});
