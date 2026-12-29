import React, { useEffect, useState } from 'react';
import { business, findProduct, stockDown } from './data/storeData';
import { useRouter } from './lib/router';
import { calmMotion } from './lib/motion.js';
import { Header } from './components/Header';
import { Logo } from './components/Logo';
import { Footer } from './components/Footer';
import { BagDialog } from './components/BagDialog';
import { Notice } from './components/Notice';
import { NoPieces } from './components/NoPieces';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductPage } from './pages/ProductPage';
import { KitPage } from './pages/KitPage';
import { StorePage } from './pages/StorePage';
import { NotFoundPage } from './pages/NotFoundPage';

/** Endereços antigos continuam abrindo a página que os substituiu. */
const PAGES = {
  '/': [HomePage, ''],
  '/masculino': [ProductsPage, 'Todas as peças'],
  '/novidades': [ProductsPage, 'Novidades', { onlyNew: true }],
  '/monte-o-kit': [KitPage, 'Monte o kit'],
  '/monte-o-look': [KitPage, 'Monte o kit'],
  '/looks': [KitPage, 'Monte o kit'],
  '/lookbook': [KitPage, 'Monte o kit'],
  '/loja': [StorePage, 'A loja'],
  '/sobre': [StorePage, 'A loja'],
  '/contato': [StorePage, 'A loja'],
};

const DESCRIPTION =
  'Moda masculina em Jacareí. Escolha as peças pelo site, mande a lista pelo WhatsApp e busque na loja da R. Santo Ivo, 508.';

function findPage(path) {
  if (path.startsWith('/produto/')) {
    const product = findProduct(path.split('/').pop());
    if (product) return [ProductPage, product.name, { product }];
    // Sem resposta do estoque não dá para dizer que a peça saiu do site.
    return stockDown ? [NoPieces, 'Peça', { as: 'h1' }] : [NotFoundPage, 'Peça não encontrada'];
  }
  return PAGES[path] ?? [NotFoundPage, 'Página não encontrada'];
}

/** A porta de aço da loja sobe na primeira página da visita, uma vez só. */
function Shutter() {
  const [closed, setClosed] = useState(() => {
    try {
      return !calmMotion() && !sessionStorage.getItem('mora-porta');
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem('mora-porta', 'aberta');
    } catch {
      /* sem armazenamento, a porta sobe de novo na próxima visita */
    }
  }, []);
  return closed ? <div className="porta lamina grid place-items-center text-white" aria-hidden="true" onAnimationEnd={() => setClosed(false)}><Logo className="w-[min(60vw,30rem)]" /></div> : null;
}

export function App() {
  const { path } = useRouter();
  const [Page, title, props] = findPage(path);
  const missing = Page === NotFoundPage;

  useEffect(() => {
    document.title = title ? `${title} | ${business.name}` : `${business.name} | Moda masculina em Jacareí`;
    document.querySelector('meta[name="description"]').content = title ? `${title}. ${DESCRIPTION}` : DESCRIPTION;
    const robots = document.querySelector('meta[data-nao-achou]');
    if (missing && !robots) {
      const meta = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
      meta.dataset.naoAchou = '';
      document.head.append(meta);
    }
    if (!missing) robots?.remove();
  }, [title, missing]);

  return (
    <>
      <Shutter />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-tinta focus:px-5 focus:py-3 focus:text-white"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Page key={path} {...props} />
      </main>
      <Footer />
      <Notice />
      <BagDialog />
    </>
  );
}
