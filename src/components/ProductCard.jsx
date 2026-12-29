import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { categoryOf, priceLabel } from '../data/storeData';
import { useBag } from '../lib/bag-context';
import { carryPhoto, flyToBag } from '../lib/motion.js';
import { Link } from '../lib/router';
import { Photo } from './Photo';
import { SizeDialog } from './SizeDialog';

export function ProductCard({ product, as: Title = 'h3' }) {
  const photo = useRef(null);
  const [choosing, setChoosing] = useState(false);
  const { add } = useBag();
  const asks = categoryOf(product).sizes.length > 0;

  const put = () => {
    if (asks) {
      setChoosing(true);
      return;
    }
    flyToBag(photo.current);
    add([{ slug: product.slug, size: '', quantity: 1 }], `${product.name} está na sacola.`);
  };

  return (
    <article className="group relative">
      <Photo ref={photo} product={product} decorative className="aspect-[4/5]" />
      {product.new ? <span className="absolute left-0 top-0 bg-placa px-3 py-1 text-sm font-semibold">Novo</span> : null}
      <div className="flex items-stretch border-b-2 border-tinta">
        <div className="min-w-0 flex-1 py-3 pr-2">
          <Title className="text-base font-semibold leading-snug tracking-normal [font-stretch:100%]">
            <Link
              to={`/produto/${product.slug}`}
              onClick={() => carryPhoto(photo.current)}
              className="decoration-2 underline-offset-4 before:absolute before:inset-0 before:content-[''] group-hover:underline"
            >
              {product.name}
            </Link>
          </Title>
          <p className="text-[0.9375rem] text-cinza">{priceLabel(product)}</p>
        </div>
        <button
          type="button"
          onClick={put}
          aria-label={`Pôr na sacola: ${product.name}`}
          className="relative z-10 grid w-12 shrink-0 place-items-center transition-colors hover:bg-tinta hover:text-white active:bg-marinho active:text-white"
        >
          <Plus size={22} aria-hidden="true" />
        </button>
      </div>
      {asks ? <SizeDialog product={product} open={choosing} onClose={() => setChoosing(false)} photo={() => photo.current} /> : null}
    </article>
  );
}
