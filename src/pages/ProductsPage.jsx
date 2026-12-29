import React from 'react';
import { X } from 'lucide-react';
import { categoryOf, products, stockDown, stockNote, usedCategories, whatsappUrl } from '../data/storeData';
import { matches } from '../lib/search.js';
import { useRouter } from '../lib/router';
import { ProductCard } from '../components/ProductCard';

export function ProductsPage({ onlyNew = false }) {
  const { path, search, navigate } = useRouter();
  const type = search.get('tipo') ?? '';
  const words = search.get('busca') ?? '';
  const pool = onlyNew ? products.filter((p) => p.new) : products;
  const list = pool.filter(
    (p) => (!type || p.category === type) && (!words || matches(`${p.name} ${categoryOf(p).name} ${p.alt}`, words)),
  );
  const tabs = usedCategories.filter((c) => pool.some((p) => p.category === c.id));

  const go = (tipo, busca) => {
    const query = new URLSearchParams({ ...(tipo ? { tipo } : {}), ...(busca ? { busca } : {}) }).toString();
    navigate(query ? `${path}?${query}` : path, { replace: true });
  };

  return (
    <div className="pagina py-10 md:py-14">
      <h1 className="text-[clamp(2.1rem,10.5vw,4.5rem)]">{words ? `Busca: ${words}` : onlyNew ? 'Novidades' : 'Todas as peças'}</h1>
      <ul className="rolar -mx-[var(--margem)] mt-8 flex gap-2 px-[var(--margem)]" aria-label="Tipo de peça">
        {[{ id: '', name: 'Tudo' }, ...tabs].map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={type === c.id}
              onClick={() => go(c.id, words)}
              className={`min-h-[3rem] whitespace-nowrap border-2 px-5 font-semibold transition-colors ${
                type === c.id ? 'border-tinta bg-tinta text-white' : 'border-linha bg-white hover:border-tinta'
              }`}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex min-h-[2.75rem] items-center gap-4 text-cinza">
        <p role="status">{list.length === 1 ? '1 peça' : `${list.length} peças`}</p>
        {words ? (
          <button type="button" onClick={() => go(type, '')} className="chegar flex min-h-[2.75rem] items-center gap-2 bg-ceu px-4 text-tinta">
            Tirar a busca “{words}”
            <X size={17} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {list.length ? (
        <>
          <h2 className="sr-only">Peças</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {list.map((product) => (
              <li key={product.slug} className="chegar">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="max-w-xl py-12">
          <h2 className="text-3xl md:text-4xl">{stockDown ? 'As peças não carregaram agora. A loja mostra pelo WhatsApp.' : 'Não está no site, mas pode estar na loja'}</h2>
          <a
            href={whatsappUrl(`Olá! Procurei ${words ? `“${words}”` : 'uma peça'} no site da Mora Modas Masculina e não achei. Vocês têm na loja?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="botao botao-whats mt-7"
          >
            Perguntar no WhatsApp
          </a>
        </div>
      )}
      <p className="mt-14 max-w-2xl text-[0.9375rem] text-cinza">
        {stockNote}
      </p>
    </div>
  );
}
