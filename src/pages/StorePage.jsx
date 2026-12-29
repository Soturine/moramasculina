import React from 'react';
import { business, imageUrl } from '../data/storeData';
import { VisitStore } from '../components/VisitStore';

export function StorePage() {
  return (
    <>
      <VisitStore as="h1" />
      <img src={imageUrl('fachada.webp')} alt="Fachada da loja, com a placa azul, o toldo cinza e o número 508" className="max-h-[80svh] w-full object-cover object-[50%_30%] lg:hidden" />
      <section className="pagina grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
        <figure>
          <img src={imageUrl('interior.webp')} alt="Dentro da loja: letreiro MORA na parede preta e arara de bermudas estampadas" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </figure>
        <div>
          <h2 className="text-4xl md:text-6xl">Muito mais que roupa</h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">
            Na {business.name}, estilo começa por encontrar o que combina com você. A proposta é juntar moda
            masculina, atendimento próximo e preço justo, sem complicação, para quem quer se vestir bem em Jacareí.
          </p>
          <blockquote className="mt-10 border-l-8 border-marinho pl-6 text-2xl font-semibold leading-snug">
            “{business.review}”
            <footer className="mt-3 text-base font-normal text-cinza">Avaliação de cliente no Google</footer>
          </blockquote>
          <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="botao botao-linha mt-10">
            Ver o Instagram da loja
          </a>
        </div>
      </section>
    </>
  );
}
