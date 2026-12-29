import React from 'react';
import { business, whatsappUrl } from '../data/storeData';
import { weekLines } from '../lib/hours.js';
import { OpenNow } from './OpenNow';

export function VisitStore({ as: Title = 'h2' }) {
  return (
    <section className="placa">
      <div className="pagina grid gap-12 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Title className="text-[clamp(2.1rem,10.5vw,4.5rem)]">Vem experimentar na loja</Title>
          <address className="mt-6 text-xl font-medium not-italic">
            {business.street}
            <br />
            {business.district}
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={business.mapsRoute} target="_blank" rel="noopener noreferrer" className="botao botao-tinta">
              Como chegar
            </a>
            <a href={whatsappUrl('Olá! Vi o site da Mora Modas Masculina e quero ir à loja.')} target="_blank" rel="noopener noreferrer" className="botao bg-white hover:bg-tinta hover:text-white">
              Avisar que vou
            </a>
          </div>
        </div>
        <div className="bg-tinta p-7 text-white">
          <OpenNow className="text-lg" />
          <dl className="mt-5 border-t border-white/30">
            {weekLines(business.hours).map(([days, time]) => (
              <div key={days} className="flex justify-between gap-4 border-b border-white/30 py-3">
                <dt>{days}</dt>
                <dd className="font-semibold tabular-nums">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.9375rem] text-white/80">Em feriado, confirme pelo WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
