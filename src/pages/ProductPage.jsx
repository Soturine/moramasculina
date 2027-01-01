import React, { useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { categoryOf, connected, priceLabel, products, sizesOf, stockNote, whatsappUrl } from '../data/storeData';
import { useBag } from '../lib/bag-context';
import { flyToBag } from '../lib/motion.js';
import { Link } from '../lib/router';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { SizeChoice } from '../components/SizeChoice';
import { SizeTable } from '../components/SizeTable';
import { sizeNote } from '../components/SizeDialog';

/** Para um kit, o que falta vale mais do que outra peça igual. */
function goesWith(product) {
  const others = products.filter((p) => p.slug !== product.slug);
  const picks = [...new Set(others.map((p) => p.category))]
    .filter((c) => c !== product.category)
    .map((c) => others.find((p) => p.category === c && p.photo !== product.photo))
    .filter(Boolean);
  return [...picks, ...others.filter((p) => !picks.includes(p))].slice(0, 4);
}

export function ProductPage({ product }) {
  const { add } = useBag();
  const photo = useRef(null);
  const [size, setSize] = useState('');
  const [tries, setTries] = useState(0);
  const category = categoryOf(product);
  const sizes = sizesOf(product);
  const asks = sizes.length > 0;
  const shown = { ...product, ...product.shots?.[size] };

  const put = () => {
    if (asks && !size) {
      setTries(tries + 1);
      return;
    }
    flyToBag(photo.current);
    add([{ slug: product.slug, size, quantity: 1 }], `${product.name}${sizeNote(size)} está na sacola.`);
  };

  return (
    <>
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <Photo ref={photo} product={shown} eager data-foto-da-peca viewName="peca" className="aspect-[4/5] lg:aspect-auto lg:h-[calc(100svh-5rem)] lg:min-h-[36rem]" />
        <div className="flex flex-col justify-center px-[var(--margem)] py-8 lg:px-14">
          <Link to={`/masculino?tipo=${category.id}`} className="elo gap-2 self-start text-cinza">
            <ArrowLeft size={18} aria-hidden="true" />
            {category.name}
          </Link>
          <h1 className="mt-3 text-[clamp(2.1rem,10vw,3.75rem)]">{product.name}</h1>
          {shown.color ? <p className="mt-3 text-[0.9375rem] text-cinza">Cor nesta foto: {shown.color}</p> : null}
          <p className="mt-5 text-2xl font-semibold">{priceLabel(product)}</p>
          {product.description ? <p className="mt-5 max-w-md">{product.description}</p> : null}
          {product.composition ? (
            <p className="mt-3 max-w-md">
              <span className="font-semibold">Composição</span> {product.composition}
            </p>
          ) : null}
          {asks ? (
            <div className="mt-8">
              <SizeChoice key={tries} legend="Qual é o seu tamanho?" sizes={sizes} value={size} onChange={setSize} wrong={tries > 0 && !size} />
              <p className="mt-3 text-[0.9375rem] text-cinza">{connected ? 'Aparece só o que há na loja agora.' : 'A loja confirma se tem no seu tamanho.'}</p>
            </div>
          ) : null}
          <div className="mt-8 grid max-w-md gap-3">
            <button type="button" className="botao botao-tinta" onClick={put}>
              Pôr na sacola
            </button>
            <a
              href={whatsappUrl(`Olá! Vi a peça ${product.name} no site da Mora Modas Masculina. Quais cores e tamanhos vocês têm? Qual é o valor?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="botao botao-linha"
            >
              Perguntar sobre esta peça
            </a>
          </div>
          {product.sizeTable ? <SizeTable table={product.sizeTable} /> : null}
          <p className="mt-8 max-w-md text-[0.9375rem] text-cinza">{product.sample ? 'Foto ilustrativa de banco de imagens. ' : ''}{connected ? stockNote : 'Site em demonstração: a loja confirma se ainda tem a peça.'}</p>
        </div>
      </div>
      <section className="pagina py-16 md:py-24">
        <h2 className="text-4xl md:text-6xl">Combina com</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {goesWith(product).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
