import React, { useState } from 'react';
import { business, connected, imageUrl, products, usedCategories } from '../data/storeData';
import { Link } from '../lib/router';
import { canBuildKit, KitBuilder } from '../components/KitBuilder';
import { NoPieces } from '../components/NoPieces';
import { Photo } from '../components/Photo';
import { OpenNow } from '../components/OpenNow';
import { ProductCard } from '../components/ProductCard';
import { VisitStore } from '../components/VisitStore';

/** Atrás da porta de aço que sobe está a loja de verdade. */
function Hero() {
  return (
    <section className="lamina text-white">
      <div className="grid lg:grid-cols-[1fr_1.08fr]">
        <div className="flex flex-col justify-center px-[var(--margem)] py-12 max-lg:order-2 lg:py-16 lg:pl-[max(var(--margem),calc((100vw-84rem)/2+var(--margem)))]">
          <h1 className="text-[clamp(3.25rem,7.6vw,7.75rem)] leading-[0.86]">
            Vista
            <br />
            sua
            <br />
            atitude
          </h1>
          <p className="mt-7 max-w-md text-xl leading-snug">
            Moda masculina em Jacareí. Escolha aqui, mande a lista pelo WhatsApp e busque na loja.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/masculino" className="botao bg-placa text-tinta hover:bg-white">
              Ver as peças
            </Link>
            <Link to="/monte-o-kit" className="botao border-2 border-white hover:bg-white hover:text-tinta">
              Montar um kit
            </Link>
          </div>
          <OpenNow className="mt-8" />
        </div>
        <img
          src={imageUrl('loja.webp')}
          alt="Dentro da loja: araras de camisetas e camisas dos dois lados e o letreiro MORA na parede preta do fundo"
          width="720"
          height="880"
          fetchPriority="high"
          className="h-[23rem] w-full object-cover object-[50%_38%] sm:h-[32rem] lg:h-[calc(100svh-5rem)] lg:max-h-[56rem] lg:min-h-[38rem]"
        />
      </div>
    </section>
  );
}

/** Lista grande: a foto ao lado mostra a categoria apontada. */
function Categories() {
  const [active, setActive] = useState(usedCategories[0].id);
  const shown = products.find((p) => p.category === active);
  return (
    <section className="pagina grid gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <h2 className="sr-only">Categorias</h2>
        <ul className="border-t-2 border-tinta">
          {usedCategories.map((category) => {
            const sample = products.find((p) => p.category === category.id);
            return (
              <li key={category.id} className="border-b-2 border-tinta">
                <Link
                  to={`/masculino?tipo=${category.id}`}
                  onMouseEnter={() => setActive(category.id)}
                  onFocus={() => setActive(category.id)}
                  className="larga group flex min-h-[4.75rem] items-center justify-between gap-4 py-2 text-[clamp(1.9rem,5vw,4.25rem)] transition-[padding,background-color] duration-200 hover:bg-placa hover:pl-5 focus-visible:bg-placa focus-visible:pl-5"
                >
                  {category.name}
                  <Photo product={sample} decorative className="h-16 w-16 shrink-0 lg:hidden" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="hidden lg:block">
        <Photo key={shown.slug} product={shown} decorative className="chegar sticky top-28 aspect-[4/5]" />
      </div>
    </section>
  );
}

const STEPS = [
  ['Escolha', 'Ponha as peças na sacola e diga o seu tamanho.'],
  ['Mande', 'A lista vai pronta para o WhatsApp da loja.'],
  ['Busque', 'A loja confirma o valor e separa para você.'],
];

function Shelf({ title, items, link, to }) {
  if (!items.length) return null;
  return (
    <section className="pagina py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl md:text-6xl">{title}</h2>
        <Link to={to} className="elo font-semibold underline">
          {link}
        </Link>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
        {items.slice(0, 4).map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomePage() {
  const featured = products.filter((p) => p.featured);
  // Novidade e mais vendida só existem com o estoque ligado: o Mora conta, ninguém escolhe.
  const arrivals = connected ? products.filter((p) => p.new) : [];
  const best = connected ? products.filter((p) => p.bestSeller) : [];
  return (
    <>
      <Hero />
      <Shelf title="Acabou de chegar" items={arrivals} link="Ver as novidades" to="/novidades" />
      {products.length ? <Categories /> : <NoPieces />}
      {canBuildKit() ? <KitBuilder /> : null}
      <Shelf title="Os mais vendidos" items={best} link="Ver todas as peças" to="/masculino" />
      <Shelf title="Para começar" items={featured} link="Ver todas as peças" to="/masculino" />
      <section className="bg-marinho text-white">
        <div className="pagina grid gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl">Como comprar</h2>
            <ol className="mt-8 border-t-2 border-white">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-white/35 py-5">
                  <span aria-hidden="true" className="larga text-3xl text-placa">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="text-white/85">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="flex flex-col justify-end">
            <blockquote className="text-3xl font-semibold leading-tight md:text-[2.6rem]">“{business.review}”</blockquote>
            <figcaption className="mt-6 text-white/85">Avaliação de cliente no Google, nota {business.googleRating}</figcaption>
          </figure>
        </div>
      </section>
      <VisitStore />
    </>
  );
}
