import React from 'react';
import { business, whatsappUrl } from '../data/storeData';
import { Link } from '../lib/router';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-tinta text-white">
      <div className="pagina grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo className="mb-10 h-16 w-auto" />
          <p className="larga max-w-md text-4xl md:text-5xl">Não achou? Pergunte.</p>
          <p className="mt-5 max-w-sm text-white/80">A loja tem mais peças do que cabe aqui.</p>
          <a href={whatsappUrl('Olá! Vim pelo site da Mora Modas Masculina e queria saber se vocês têm uma peça.')} target="_blank" rel="noopener noreferrer" className="botao mt-7 bg-placa text-tinta hover:bg-white">
            Falar com a loja
          </a>
        </div>
        <nav aria-label="Rodapé">
          <ul>
            {[['/masculino', 'Todas as peças'], ['/monte-o-kit', 'Monte o kit'], ['/novidades', 'Novidades'], ['/loja', 'A loja']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="elo">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <p>{business.street}</p>
          <p>{business.district}</p>
          <a href={`tel:+${business.whatsapp}`} className="elo">
            {business.phone}
          </a>
          <br />
          <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="elo">
            {business.instagramHandle}
          </a>
        </address>
      </div>
      <p className="pagina border-t border-white/25 py-6 text-[0.9375rem] text-white/80">
        © {new Date().getFullYear()} {business.name}. Um espaço de respeito, estilo e boas-vindas para todos.
      </p>
    </footer>
  );
}
