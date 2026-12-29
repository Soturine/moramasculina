/** Regras da sacola, sem tela: a lista vira uma mensagem de WhatsApp. */
export const MAX_EACH = 9;

const same = (a, b) => a.slug === b.slug && a.size === b.size;

export function addItems(bag, items) {
  return items.reduce(
    (list, item) =>
      list.some((b) => same(b, item))
        ? list.map((b) => (same(b, item) ? { ...b, quantity: Math.min(MAX_EACH, b.quantity + item.quantity) } : b))
        : [...list, item],
    bag,
  );
}

export function setQuantity(bag, item, quantity) {
  if (quantity < 1) return bag.filter((b) => !same(b, item));
  return bag.map((b) => (same(b, item) ? { ...b, quantity: Math.min(MAX_EACH, quantity) } : b));
}

export const countItems = (bag) => bag.reduce((n, b) => n + b.quantity, 0);

/** `names` traduz o código da peça; peça que saiu do site fica de fora. */
export function bagMessage(bag, names, delivery) {
  const lines = bag
    .filter((item) => names[item.slug])
    .map(({ slug, size, quantity }) => {
      const detail = size === '?' ? ' (não sei o tamanho, me ajude)' : size ? ` (tamanho ${size})` : '';
      return `• ${quantity}x ${names[slug]}${detail}`;
    });
  const how = delivery === 'entrega' ? 'Quero saber sobre a entrega no meu endereço.' : 'Quero buscar na loja.';
  return ['Olá! Escolhi estas peças no site da Mora Modas Masculina:', '', ...lines, '', `${how} Vocês têm? Qual é o valor?`].join('\n');
}

/** O que está guardado no aparelho pode ser antigo ou estar estragado. */
export function readBag(raw) {
  try {
    const data = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter((x) => x && typeof x.slug === 'string')
      .map((x) => ({
        slug: x.slug,
        size: typeof x.size === 'string' ? x.size : '',
        quantity: Math.min(MAX_EACH, Math.max(1, Math.trunc(Number(x.quantity)) || 1)),
      }));
  } catch {
    return [];
  }
}
