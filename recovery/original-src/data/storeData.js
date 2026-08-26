export const business = {
  name: 'Mora Modas Masculina',
  shortName: 'Mora Modas',
  phone: '(12) 98145-3977',
  whatsapp: '5512981453977',
  address: 'R. Santo Ivo, 508 - Cidade Salvador, Jacareí - SP, 12312-190',
  instagram: 'https://www.instagram.com/moramodamasculina/',
  instagramHandle: '@moramodamasculina',
  mapsRoute: 'https://www.google.com/maps/place/Mora+Modas+Masculina/@-23.3026753,-45.9318532,75m/data=!3m1!1e3!4m6!3m5!1s0x94cdcb61f1629669:0x755f22615d85950d!8m2!3d-23.3026876!4d-45.9318343!16s%2Fg%2F11k4201g2j!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDgyMy4wIKXMDSoASAFQAw%3D%3D',
  openingHours: 'Consulte nosso horário atualizado pelo WhatsApp ou Google.',
  googleRating: 5,
  googleReviews: 1,
  review: 'Atendimento excelente, preço justo, um lugar aconchegante, encontrei tudo que precisava.',
};

// Dados demonstrativos: substitua fotos e campos quando o catálogo real estiver disponível.
export const categories = [
  { id: 'camisetas', name: 'Camisetas' }, { id: 'camisas', name: 'Camisas' },
  { id: 'calcas', name: 'Calças' }, { id: 'bermudas', name: 'Bermudas' },
  { id: 'conjuntos', name: 'Conjuntos' }, { id: 'acessorios', name: 'Acessórios' },
];

export const products = [
  { id: 'look-camisa-01', slug: 'camisa-editorial-01', name: 'Camisa editorial 01', category: 'camisas', description: 'Peça demonstrativa para apresentar a curadoria da loja.', price: null, sizes: [], colors: [], tags: ['novidade', 'camisa'], images: ['https://images.unsplash.com/photo-1613053342567-924891457d16?auto=format&fit=crop&w=900&q=85'], featured: true, new: true, active: true, demo: true },
  { id: 'look-camiseta-01', slug: 'camiseta-editorial-01', name: 'Camiseta editorial 01', category: 'camisetas', description: 'Exemplo substituível por uma peça real do catálogo.', price: null, sizes: [], colors: [], tags: ['casual', 'camiseta'], images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85'], featured: true, new: true, active: true, demo: true },
  { id: 'look-calca-01', slug: 'calca-editorial-01', name: 'Calça editorial 01', category: 'calcas', description: 'Imagem demonstrativa; confirme disponibilidade diretamente na loja.', price: null, sizes: [], colors: [], tags: ['calça', 'dia a dia'], images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85'], featured: true, new: false, active: true, demo: true },
  { id: 'look-jaqueta-01', slug: 'jaqueta-editorial-01', name: 'Jaqueta editorial 01', category: 'conjuntos', description: 'Referência visual temporária para o lookbook da Mora.', price: null, sizes: [], colors: [], tags: ['look', 'novidade'], images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85'], featured: true, new: true, active: true, demo: true },
];

export const looks = [
  { id: 'casual', title: 'Casual', context: 'Para o dia a dia', description: 'Uma inspiração leve para vestir sua rotina do seu jeito.', image: 'https://images.pexels.com/photos/5582090/pexels-photo-5582090.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 'noite', title: 'Noite', context: 'Presença sem esforço', description: 'Composições demonstrativas para encontros e ocasiões especiais.', image: 'https://images.pexels.com/photos/6764950/pexels-photo-6764950.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { id: 'fim-de-semana', title: 'Fim de semana', context: 'Mais do seu jeito', description: 'Ideias visuais para descobrir novas possibilidades na loja.', image: 'https://images.pexels.com/photos/15661618/pexels-photo-15661618.jpeg?auto=compress&cs=tinysrgb&w=1200' },
];

export const getProductBySlug = (slug) => products.find((product) => product.slug === slug && product.active);
export const whatsappUrl = (message) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
export const productMessage = (product) => `Olá! Vi a peça ${product.name} no site da Mora Modas Masculina e gostaria de saber mais sobre preço, tamanho, cores e disponibilidade.`;