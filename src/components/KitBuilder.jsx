import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Shuffle } from 'lucide-react';
import { categoryOf, products, sizesOf } from '../data/storeData';
import { useBag } from '../lib/bag-context';
import { flyToBag } from '../lib/motion.js';
import { Link } from '../lib/router';
import { Photo } from './Photo';
import { SizeChoice } from './SizeChoice';

const PARTS = [
  { id: 'cima', label: 'Em cima', ask: 'Seu tamanho de camiseta' },
  { id: 'baixo', label: 'Embaixo', ask: 'Seu tamanho de calça ou bermuda' },
  { id: 'fim', label: 'Para fechar', ask: 'Qual para fechar' },
];
/** Parte sem peça na loja não aparece. Com menos de duas, não há o que combinar. */
const layersNow = () => PARTS.map((layer) => ({ ...layer, options: products.filter((p) => p.layer === layer.id) })).filter((l) => l.options.length);
export const canBuildKit = () => layersNow().length > 1;

/** Cada faixa é uma parte do corpo; passar para o lado troca só aquela peça. */
function Strip({ layer, index, way, onChange, photo, eager, alone }) {
  const start = useRef(null);
  const product = layer.options[index];
  const arrow = 'absolute top-1/2 z-10 grid h-14 w-12 -translate-y-1/2 place-items-center bg-white text-tinta transition-colors hover:bg-placa active:bg-placa';

  return (
    <div
      role="group"
      aria-label={layer.label}
      className={`relative h-[clamp(9.5rem,24svh,15rem)] touch-pan-y select-none overflow-hidden lg:h-full ${layer.id === 'baixo' ? 'lg:col-start-2 lg:row-span-2 lg:row-start-1' : alone ? 'lg:row-span-2' : ''}`}
      onPointerDown={(event) => {
        start.current = event.clientX;
      }}
      onPointerUp={(event) => {
        const distance = start.current === null ? 0 : event.clientX - start.current;
        start.current = null;
        if (Math.abs(distance) > 40) onChange(distance < 0 ? 1 : -1);
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
    >
      <Photo key={product.slug} ref={photo} product={product} eager={eager} className={`h-full w-full ${way > 0 ? 'trocar-frente' : way < 0 ? 'trocar-tras' : ''}`} />
      <button type="button" className={`${arrow} left-0`} onClick={() => onChange(-1)} aria-label={`${layer.label}: anterior`}>
        <ArrowLeft size={22} aria-hidden="true" />
      </button>
      <button type="button" className={`${arrow} right-0`} onClick={() => onChange(1)} aria-label={`${layer.label}: próxima`}>
        <ArrowRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
}

export function KitBuilder({ as: Title = 'h2' }) {
  const { add } = useBag();
  const [kit, setKit] = useState([0, 0, 0]);
  const [way, setWay] = useState([0, 0, 0]);
  const [sizes, setSizes] = useState({});
  const [tries, setTries] = useState(0);
  const photos = [useRef(null), useRef(null), useRef(null)];
  const LAYERS = layersNow();
  // O estoque pode encolher com a página aberta.
  const at = (i) => kit[i] % LAYERS[i].options.length;
  const chosen = LAYERS.map((layer, i) => layer.options[at(i)]);
  const sizeOf = (i) => (sizes[LAYERS[i].id] === '?' || sizesOf(chosen[i]).includes(sizes[LAYERS[i].id]) ? sizes[LAYERS[i].id] : '');
  const missing = (i) => sizesOf(chosen[i]).length > 0 && !sizeOf(i);

  const change = (row, step) => {
    const total = LAYERS[row].options.length;
    setKit(kit.map((n, i) => (i === row ? (at(i) + step + total) % total : n)));
    setWay(way.map((_, i) => (i === row ? step : 0)));
  };

  // Sempre muda as três, para o botão nunca parecer quebrado.
  const surprise = () => {
    setKit(kit.map((n, i) => {
      if (!LAYERS[i]) return n;
      const total = LAYERS[i].options.length;
      return (n + 1 + Math.floor(Math.random() * (total - 1))) % total;
    }));
    setWay([1, -1, 1]);
  };

  const put = () => {
    if (chosen.some((_, i) => missing(i))) {
      setTries(tries + 1);
      return;
    }
    photos.slice(0, chosen.length).forEach((photo, i) => flyToBag(photo.current, i * 90));
    add(
      chosen.map((product, i) => ({ slug: product.slug, size: sizesOf(product).length ? sizeOf(i) : '', quantity: 1 })),
      'O kit inteiro está na sacola.',
    );
  };

  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr]">
      <div className="grid gap-1 bg-tinta lg:min-h-[46rem] lg:grid-cols-2 lg:grid-rows-2">
        {LAYERS.map((layer, i) => (
          <Strip key={layer.id} layer={layer} alone={LAYERS.length === 2} index={at(i)} way={way[i]} onChange={(step) => change(i, step)} photo={photos[i]} eager={Title === 'h1'} />
        ))}
      </div>
      <div className="flex flex-col justify-center bg-ceu px-[var(--margem)] py-10 lg:px-14">
        <Title className="text-4xl md:text-6xl">Monte o kit</Title>
        <p className="mt-4 max-w-md">Troque cada peça até combinar. Gostou? Vai tudo junto para a sacola.</p>
        <ul className="mt-6 border-t-2 border-tinta" aria-live="polite">
          {chosen.map((product) => (
            <li key={product.layer} className="flex items-center justify-between gap-4 border-b border-tinta/25">
              <Link to={`/produto/${product.slug}`} className="elo font-semibold">
                {product.name}
              </Link>
              <span className="text-[0.9375rem] text-cinza">{categoryOf(product).name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-5">
          {LAYERS.map((layer, i) =>
            sizesOf(chosen[i]).length ? (
              <SizeChoice
                key={`${layer.id}${tries}`}
                legend={layer.ask}
                sizes={sizesOf(chosen[i])}
                value={sizeOf(i)}
                onChange={(size) => setSizes({ ...sizes, [layer.id]: size })}
                wrong={tries > 0 && missing(i)}
              />
            ) : null,
          )}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className="botao botao-tinta grow max-sm:w-full" onClick={put}>
            Pôr o kit na sacola
          </button>
          <button type="button" className="botao botao-linha max-sm:w-full" onClick={surprise}>
            <Shuffle size={19} aria-hidden="true" />
            Me surpreenda
          </button>
        </div>
      </div>
    </div>
  );
}
