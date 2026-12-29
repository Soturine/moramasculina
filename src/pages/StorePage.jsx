import React from 'react';
import { business, imageUrl } from '../data/storeData';
import { VisitStore } from '../components/VisitStore';

export function StorePage() {
  return (
    <>
      <VisitStore as="h1" />
      <section className="pagina grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
        <figure>
          <img src={imageUrl('fachada.webp')} alt="Fachada da loja acesa no fim da tarde, com a placa Mora Modas Masculina e manequins na porta" loading="lazy" className="aspect-[3/4] w-full object-cover" />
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
      <img
        src={imageUrl('interior.webp')}
        alt="Parede de bonés, relógios, bolsas e chinelos"
        loading="lazy"
        className="h-[70svh] w-full object-cover object-[50%_35%] md:hidden"
      />
    </>
  );
}
