import React from 'react';
import { whatsappUrl } from '../data/storeData';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <div className="pagina py-20 md:py-32">
      <h1 className="max-w-3xl text-[clamp(2.1rem,10.5vw,4.5rem)]">Esta página não existe mais</h1>
      <p className="mt-6 max-w-lg text-xl">A peça pode ter saído do site. Veja o que tem agora ou pergunte para a loja.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/masculino" className="botao botao-tinta">
          Ver todas as peças
        </Link>
        <a href={whatsappUrl('Olá! Procurei uma peça no site da Mora Modas Masculina e não achei.')} target="_blank" rel="noopener noreferrer" className="botao botao-linha">
          Perguntar no WhatsApp
        </a>
      </div>
    </div>
  );
}
