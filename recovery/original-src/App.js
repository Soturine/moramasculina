import React, { useEffect, useState } from 'react';
import { Navbar, Footer, FloatingWhatsApp } from './components/Layout';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { NovidadesView } from './components/NovidadesView';
import { LookbookView } from './components/LookbookView';
import { SobreView } from './components/SobreView';
import { ContatoView } from './components/ContatoView';
import { business, getProductBySlug } from './data/storeData';

const routeState = () => {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (path.startsWith('/produto/')) return { page: 'produto', product: getProductBySlug(path.split('/').pop()) };
  return { page: path === '/' ? 'home' : path.slice(1) };
};

export default function App() {
  const [route, setRoute] = useState(routeState);
  const navigate = (page, product) => {
    const path = product ? `/produto/${product.slug}` : (page === 'home' ? '/' : `/${page}`);
    window.history.pushState({}, '', path); setRoute({ page, product }); window.scrollTo(0, 0);
  };
  useEffect(() => { const onPop = () => setRoute(routeState()); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []);
  useEffect(() => {
    document.title = route.page === 'home' ? 'Mora Modas Masculina | Moda Masculina em Jacareí' : `${route.page === 'produto' ? route.product?.name : route.page} | Mora Modas Masculina`;
    const description = document.querySelector('meta[name="description"]'); if (description) description.content = 'Moda masculina em Jacareí com estilo, variedade, atendimento próximo e preço justo. Conheça a Mora Modas Masculina e fale conosco pelo WhatsApp.';
    const schema = document.getElementById('mora-schema'); if (schema) schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ClothingStore', name: business.name, telephone: '+55 12 98145-3977', address: { '@type': 'PostalAddress', streetAddress: 'R. Santo Ivo, 508', addressLocality: 'Jacareí', addressRegion: 'SP', postalCode: '12312-190', addressCountry: 'BR' }, sameAs: [business.instagram] });
  }, [route]);
  const view = route.page === 'produto' && route.product ? <ProductDetailView product={route.product} navigate={navigate} /> : {
    home: <HomeView navigate={navigate} />, masculino: <CatalogView navigate={navigate} />, novidades: <NovidadesView navigate={navigate} />, looks: <LookbookView />, lookbook: <LookbookView />, sobre: <SobreView />, loja: <ContatoView />, contato: <ContatoView />,
  }[route.page] || <HomeView navigate={navigate} />;
  return <div className="app-shell" data-testid="app-root"><Navbar page={route.page} navigate={navigate} /><main>{view}</main><Footer navigate={navigate} /><FloatingWhatsApp /></div>;
}