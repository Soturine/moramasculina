import React from 'react';
import { stockDown, whatsappUrl } from '../data/storeData';

/** A loja sempre atende, mesmo quando o site não tem o que mostrar. */
export function NoPieces({ as: Title = 'h2' }) {
  return (
    <section className="pagina py-16 md:py-24">
      <Title className="max-w-2xl text-4xl md:text-6xl">{stockDown ? 'As peças não carregaram agora' : 'As peças estão chegando'}</Title>
      <p className="mt-4 max-w-md">A loja mostra tudo o que tem pelo WhatsApp.</p>
      <a href={whatsappUrl('Olá! Vim pelo site da Mora Modas Masculina. O que vocês têm na loja hoje?')} target="_blank" rel="noopener noreferrer" className="botao botao-whats mt-7">
        Perguntar no WhatsApp
      </a>
    </section>
  );
}
