import { fetchPieces, toProducts } from './moraCatalog.js';

/** Tudo o que muda na loja fica aqui: contato, textos e peças. */
export const business = {
  name: 'Mora Modas Masculina',
  shortName: 'Mora Modas',
  phone: '(12) 98145-3977',
  whatsapp: '5512981453977',
  street: 'R. Santo Ivo, 508',
  district: 'Cidade Salvador, Jacareí - SP, 12312-190',
  instagram: 'https://www.instagram.com/moramodasmasculina/',
  instagramHandle: '@moramodasmasculina',
  mapsRoute:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Mora Modas Masculina, R. Santo Ivo, 508 - Cidade Salvador, Jacareí - SP, 12312-190'),
  /** Horário da ficha da loja no Google, de domingo a sábado. `null` é dia fechado. */
  hours: [
    ['09:00', '13:00'],
    ['09:00', '18:00'],
    ['09:00', '18:00'],
    ['09:00', '18:00'],
    ['09:00', '18:00'],
    ['09:00', '18:00'],
    ['09:00', '17:00'],
  ],
  googleRating: 5,
  googleReviews: 1,
  review: 'Atendimento excelente, preço justo, um lugar aconchegante, encontrei tudo que precisava.',
};

/** Tamanhos que o cliente pode dizer que usa. Não é estoque: a loja confirma. */
const LETTERS = ['P', 'M', 'G', 'GG', 'XG'];
const NUMBERS = ['38', '40', '42', '44', '46', '48'];

/** Categoria sem peça não aparece no site. */
export const categories = [
  { id: 'camisas', name: 'Camisas', sizes: LETTERS },
  { id: 'camisetas', name: 'Camisetas', sizes: LETTERS },
  { id: 'bermudas', name: 'Bermudas', sizes: NUMBERS },
  { id: 'calcas', name: 'Calças', sizes: NUMBERS },
  { id: 'moletons', name: 'Moletons e jaquetas', sizes: LETTERS },
  { id: 'intima', name: 'Moda íntima', sizes: LETTERS },
  { id: 'acessorios', name: 'Acessórios', sizes: [] },
];

/**
 * Peças de exemplo, para mostrar o site funcionando. Boa parte das fotos é da
 * própria loja; `sample: true` marca as de banco de imagens, que não são peças
 * da loja. Troque pela foto da peça de verdade em `public/images/`.
 *
 * - `price`: em reais. `null` mostra "Consulte o valor".
 * - `focus`: parte da foto que não pode ser cortada; `zoom` aproxima dela.
 * - `layer`: onde a peça entra em "Monte o kit" (cima, baixo ou fim).
 */
const examples = [
  { slug: 'camisa-azul-folhagem', name: 'Camisa azul de folhagem', category: 'camisas', layer: 'cima', photo: 'camisa-azul-folhagem.webp', alt: 'Camisa azul de manga curta com folhas brancas e laranja', focus: '50% 42%', price: null, new: true, featured: true },
  { slug: 'camiseta-vermelha', name: 'Camiseta vermelha', category: 'camisetas', layer: 'cima', photo: 'camiseta-vermelha.webp', alt: 'Camiseta vermelha lisa no manequim', focus: '45% 30%', price: null, new: false, featured: false },
  { slug: 'moletom-vinho', name: 'Moletom vinho com capuz', category: 'moletons', layer: 'cima', photo: 'moletom-vinho.webp', alt: 'Moletom vinho com capuz e bolso canguru', focus: '55% 62%', price: null, new: true, featured: true },
  { slug: 'polo-off-white', name: 'Polo off-white', category: 'camisas', layer: 'cima', photo: 'polo-off-white.webp', alt: 'Camisa polo off-white no manequim', focus: '40% 50%', price: null, new: false, featured: false },
  { slug: 'camisa-jeans', name: 'Camisa jeans', category: 'camisas', layer: 'cima', photo: 'camisa-jeans.webp', alt: 'Homem com camisa jeans clara', focus: '50% 28%', price: null, new: false, featured: false, sample: true },
  { slug: 'camiseta-branca', name: 'Camiseta branca', category: 'camisetas', layer: 'cima', photo: 'produto-camiseta-editorial-01.avif', alt: 'Homem com camiseta branca lisa', focus: '50% 40%', price: null, new: false, featured: false, sample: true },
  { slug: 'bermuda-bege', name: 'Bermuda bege', category: 'bermudas', layer: 'baixo', photo: 'bermuda-bege.webp', alt: 'Bermuda bege de sarja no manequim', focus: '50% 40%', price: null, new: true, featured: true },
  { slug: 'samba-cancao-estampada', name: 'Samba-canção estampada', category: 'intima', photo: 'samba-cancao-estampada.webp', alt: 'Samba-canção azul com estampa de mosaico', focus: '50% 30%', price: null, new: true, featured: false },
  { slug: 'calca-cargo-preta', name: 'Calça cargo preta', category: 'calcas', layer: 'baixo', photo: 'calca-cargo-preta.webp', alt: 'Calça cargo preta com cordão e bolsos laterais', focus: '50% 40%', price: null, new: true, featured: true },
  { slug: 'bermuda-jeans', name: 'Bermuda jeans', category: 'bermudas', layer: 'baixo', photo: 'bermuda-jeans.webp', alt: 'Bermuda jeans azul com lavagem clara', focus: '55% 60%', price: null, new: false, featured: false },
  { slug: 'calca-destroyed-cinza', name: 'Calça destroyed cinza', category: 'calcas', layer: 'baixo', photo: 'calca-destroyed-cinza.webp', alt: 'Calça jeans cinza com rasgos', focus: '45% 40%', price: null, new: false, featured: false },
  { slug: 'calca-jeans-escura', name: 'Calça jeans escura', category: 'calcas', layer: 'baixo', photo: 'produto-calca-editorial-01.avif', alt: 'Calça jeans escura estendida', focus: '50% 20%', price: null, new: false, featured: false, sample: true },
  { slug: 'camiseta-estampa-tropical', name: 'Camiseta preta estampada', category: 'camisetas', layer: 'cima', photo: 'camiseta-estampa-tropical.webp', alt: 'Camiseta preta com estampa tropical no peito', focus: '45% 30%', price: null, new: false, featured: false },
  { slug: 'bolsa-transversal', name: 'Bolsa transversal', category: 'acessorios', layer: 'fim', photo: 'bolsa-transversal.webp', alt: 'Bolsa transversal cinza sobre camiseta vermelha', focus: '40% 40%', price: null, new: true, featured: false },
  { slug: 'bone', name: 'Boné', category: 'acessorios', layer: 'fim', photo: 'bones.webp', alt: 'Prateleiras com bonés de várias cores', focus: '50% 45%', price: null, new: true, featured: false },
  { slug: 'chinelo', name: 'Chinelo de dedo', category: 'acessorios', layer: 'fim', photo: 'chinelos.webp', alt: 'Chinelos de várias cores pendurados', focus: '60% 25%', price: null, new: false, featured: false },
];

const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
/** Endereço da vitrine da loja no Mora Core. Vazio, o site mostra os exemplos. */
const MORA_URL = (import.meta.env?.VITE_MORA_URL ?? '').trim();
export const connected = MORA_URL !== '';

/** Trocados por inteiro quando o estoque responde: quem usa lê na hora de desenhar. */
export let products = connected ? [] : examples;
export let usedCategories = categories.filter((c) => products.some((p) => p.category === c.id));
/** O estoque não respondeu. Peça de exemplo nunca entra no lugar. */
export let stockDown = false;

export async function loadCatalog() {
  if (!connected) return;
  try {
    const read = toProducts(await fetchPieces(MORA_URL), MORA_URL.replace(/\/+$/, ''));
    products = read.products;
    usedCategories = read.categories;
    stockDown = false;
  } catch (error) {
    console.error(error);
    stockDown = products.length === 0; // já tinha lido antes: continua com o que sabe
  }
}

export const stockNote = connected
  ? 'Preços e tamanhos do estoque da loja. Outra pessoa pode levar antes: a loja confirma e separa pelo WhatsApp.'
  : 'Site em demonstração: as peças são exemplos. A loja confirma o que tem pelo WhatsApp.';
export const imageUrl = (file) => (/^https?:/.test(file) ? file : `${base}/images/${file}`);
export const categoryOf = (product) => usedCategories.find((c) => c.id === product.category);
/** Com o estoque ligado, são as opções que existem; sem ele, os tamanhos que a pessoa pode dizer. */
export const sizesOf = (product) => product.sizes ?? categoryOf(product).sizes;
export const findProduct = (slug) => products.find((p) => p.slug === slug);
export const priceLabel = (product) =>
  product.price == null
    ? 'Consulte o valor'
    : `${product.priceVaries ? 'A partir de ' : ''}${product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`;
export const whatsappUrl = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
