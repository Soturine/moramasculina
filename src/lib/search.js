export const plain = (text) =>
  text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/** "Camisas azúl" acha "camisa azul": perdoa acento, plural e ordem. */
export function matches(text, words) {
  const inside = plain(text);
  return plain(words)
    .split(/\s+/)
    .every((word) => inside.includes(word.length > 3 ? word.replace(/s$/, '') : word));
}
