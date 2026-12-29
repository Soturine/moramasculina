import React, { useState } from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { business, usedCategories, whatsappUrl } from '../data/storeData';
import { useBag } from '../lib/bag-context';
import { Link, useRouter } from '../lib/router';
import { Dialog, DialogTitle } from './Dialog';
import { Logo } from './Logo';

const LINKS = [
  ['/masculino', 'Peças'],
  ['/monte-o-kit', 'Monte o kit'],
  ['/novidades', 'Novidades'],
  ['/loja', 'A loja'],
];
const ICON = 'relative grid h-12 w-12 place-items-center transition-colors hover:bg-white hover:text-tinta';

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [words, setWords] = useState('');
  const { count, setOpen } = useBag();
  const { navigate } = useRouter();

  const find = (text) => {
    if (!text.trim()) return;
    setSearch(false);
    setWords('');
    navigate(`/masculino?busca=${encodeURIComponent(text.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-tinta text-white" style={{ viewTransitionName: 'topo' }}>
      <div className="pagina flex h-16 items-center lg:h-20">
        <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menu" className={`${ICON} -ml-3 lg:hidden`}>
          <Menu size={24} aria-hidden="true" />
        </button>
        <Link to="/" aria-label={`${business.name}, início`}>
          <Logo className="h-10 w-auto lg:h-12" />
        </Link>
        <nav aria-label="Navegação principal" className="ml-14 hidden lg:block">
          <ul className="flex gap-9 font-semibold">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="elo aria-[current=page]:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-3 ml-auto flex">
          <button type="button" onClick={() => setSearch(true)} aria-label="Buscar uma peça" className={ICON}>
            <Search size={23} aria-hidden="true" />
          </button>
          <button type="button" data-sacola onClick={() => setOpen(true)} aria-label={`Abrir a sacola, ${count} ${count === 1 ? 'peça' : 'peças'}`} className={ICON}>
            <ShoppingBag size={23} aria-hidden="true" />
            {count > 0 ? (
              <span key={count} className="carimbo absolute right-0.5 top-0.5 grid h-[1.35rem] min-w-[1.35rem] place-items-center bg-placa px-1 text-sm font-bold text-tinta tabular-nums">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <Dialog open={menu} onClose={() => setMenu(false)} shape="cheia" title="Menu">
        <DialogTitle onClose={() => setMenu(false)}>Menu</DialogTitle>
        <nav aria-label="Menu" className="px-6 pb-8">
          <ul>
            {LINKS.map(([to, label]) => (
              <li key={to} className="border-t border-linha">
                <Link to={to} onClick={() => setMenu(false)} className="larga flex min-h-[4rem] items-center text-[1.75rem]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={whatsappUrl('Olá! Vim pelo site da Mora Modas Masculina.')} target="_blank" rel="noopener noreferrer" className="botao botao-whats mt-4 w-full">
            Falar com a loja
          </a>
        </nav>
      </Dialog>

      <Dialog open={search} onClose={() => setSearch(false)} shape="cheia" title="Buscar uma peça">
        <div className="mx-auto max-w-4xl pb-10">
          <DialogTitle onClose={() => setSearch(false)}>O que você procura?</DialogTitle>
          <form
            role="search"
            className="flex px-6 pt-2"
            onSubmit={(event) => {
              event.preventDefault();
              find(words);
            }}
          >
            <input
              type="search"
              value={words}
              onChange={(event) => setWords(event.target.value)}
              aria-label="Nome da peça"
              placeholder="Ex.: bermuda"
              className="h-16 min-w-0 flex-1 rounded-none border-2 border-r-0 border-tinta px-5 text-xl placeholder:text-cinza"
            />
            <button type="submit" className="botao botao-tinta">
              Buscar
            </button>
          </form>
          <ul className="mt-5 flex flex-wrap gap-2 px-6" aria-label="Sugestões">
            {usedCategories.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => find(c.name)} className="min-h-[2.75rem] bg-ceu px-4 font-semibold hover:bg-tinta hover:text-white">
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    </header>
  );
}
