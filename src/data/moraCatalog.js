/**
 * Peças lidas do estoque da loja, no Mora Core. O Mora diz o que está publicado,
 * quais opções existem e se há ou não. Peça esgotada sai do site e volta sozinha
 * quando a loja recebe mais.
 */
const WAIT_MS = 8000;
const MAX_PAGES = 20;
const LETTERS = ['PP', 'P', 'M', 'G', 'GG', 'XG', 'XGG'];

const slug = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Onde a peça entra em "Monte o kit", pelo nome da categoria. As outras ficam só na vitrine. */
const LAYERS = [
  ['cima', /camis|polo|regata|moleto|jaqueta|blus|casaco/],
  ['baixo', /calca|bermuda|short|jogger/],
  ['fim', /acessor|bone|chinelo|cinto|bolsa|tenis|sapato|carteira|oculos/],
];

const rank = (size) => {
  const letter = LETTERS.indexOf(size);
  return letter === -1 ? 100 + (Number.parseFloat(size) || 0) : letter;
};

/** Medidas que o Mora conhece, na ordem da tabela. */
const MEASURES = { bust: 'Busto', waist: 'Cintura', hip: 'Quadril', length: 'Comprimento', sleeve: 'Manga', shoulder: 'Ombro', inseam: 'Entrepernas', foot: 'Pé' };

/** O Mora guarda milímetros; a página mostra centímetros. Ficha que não deu para ler some sem levar a peça. */
function sizeTable(sheet) {
  try {
    const used = Object.keys(MEASURES).filter((m) => sheet.measures.some((row) => row.values[m] > 0));
    if (!used.length) return undefined;
    return {
      body: sheet.measuresOf === 'body',
      columns: used.map((m) => MEASURES[m]),
      rows: sheet.measures.map(({ size, values }) => ({ size, cells: used.map((m) => (values[m] > 0 ? (values[m] / 10).toLocaleString('pt-BR') : '')) })),
    };
  } catch {
    return undefined;
  }
}

function toProduct(piece, base) {
  const open = piece.options.filter((o) => o.available);
  if (!open.length || !piece.images.length) return null;
  const colors = new Set(open.map((o) => o.attributes.cor).filter(Boolean));
  const prices = open.map((o) => Number(o.priceCents) / 100);
  if (prices.some(Number.isNaN)) return null;
  // Com mais de uma cor, a pessoa escolhe tamanho e cor de uma vez: só aparece a dupla que existe.
  const label = ({ tamanho = '', cor = '' }) => [tamanho.toUpperCase() === 'U' ? '' : tamanho, colors.size > 1 ? cor : ''].filter(Boolean).join(', ');
  const sizes = [...open]
    .sort((a, b) => rank(a.attributes.tamanho ?? '') - rank(b.attributes.tamanho ?? ''))
    .map((o) => label(o.attributes))
    .filter(Boolean);
  const category = piece.category || 'Outras peças';
  const shot = (image) => ({ photo: `${base}/foto/${image.id}?w=800`, alt: image.alt || piece.name, color: image.color || '' });
  // Cada botão abre a foto da cor dele, quando a loja disse qual é.
  const shots = open.flatMap((o) => {
    const image = piece.images.find((i) => i.color && i.color === o.attributes.cor);
    return image ? [[label(o.attributes), shot(image)]] : [];
  });
  return {
    slug: piece.slug,
    name: piece.name,
    description: piece.description,
    category: slug(category),
    categoryName: category,
    layer: LAYERS.find(([, words]) => words.test(slug(category)))?.[0],
    ...shot(piece.images[0]),
    shots: Object.fromEntries(shots),
    composition: typeof piece.sheet?.composition === 'string' ? piece.sheet.composition : '',
    sizeTable: sizeTable(piece.sheet),
    focus: '50% 30%',
    price: Math.min(...prices),
    priceVaries: new Set(prices).size > 1,
    sizes: [...new Set(sizes)],
    new: piece.new === true,
    featured: piece.featured === true,
    bestSeller: piece.bestSeller === true,
  };
}

export function toProducts(pieces, base) {
  const products = pieces.flatMap((piece) => {
    try {
      return toProduct(piece, base) ?? [];
    } catch {
      return []; // peça com dado estranho não derruba as outras
    }
  });
  const categories = [...new Map(products.map((p) => [p.category, { id: p.category, name: p.categoryName, sizes: [] }])).values()];
  return { products, categories };
}

export async function fetchPieces(address, get = fetch) {
  const base = address.replace(/\/+$/, '');
  const all = [];
  let next = '';
  for (let page = 0; page < MAX_PAGES; page++) {
    const answer = await get(`${base}/catalogo.json${next ? `?after=${encodeURIComponent(next)}` : ''}`, { signal: AbortSignal.timeout(WAIT_MS) });
    if (!answer.ok) throw new Error(`O catálogo da loja respondeu ${answer.status}.`);
    const read = await answer.json();
    all.push(...read.pieces);
    if (!read.next) break;
    next = read.next;
  }
  return all;
}
