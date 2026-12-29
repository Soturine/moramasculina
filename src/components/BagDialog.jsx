import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { findProduct, products, whatsappUrl } from '../data/storeData';
import { bagMessage, MAX_EACH } from '../lib/bag.js';
import { useBag } from '../lib/bag-context';
import { Link } from '../lib/router';
import { Dialog, DialogTitle } from './Dialog';
import { Photo } from './Photo';

const DELIVERY = [
  ['retirar', 'Busco na loja'],
  ['entrega', 'Quero entrega'],
];

function Line({ item, onRemove }) {
  const { change } = useBag();
  const product = findProduct(item.slug);
  if (!product) return null;
  const step = 'grid h-11 w-11 place-items-center hover:bg-ceu disabled:opacity-35';
  return (
    <li className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-linha py-4">
      <Photo product={product} decorative className="h-28" />
      <div className="flex min-w-0 flex-col">
        <p className="font-semibold leading-snug">{product.name}</p>
        <p className="text-[0.9375rem] text-cinza">
          {item.size === '?' ? 'A loja ajuda com o tamanho' : item.size ? `Tamanho ${item.size}` : 'Tamanho único'}
        </p>
        <div className="-ml-3 mt-auto flex items-center">
          <button type="button" className={step} disabled={item.quantity === 1} onClick={() => change(item, item.quantity - 1)} aria-label={`Uma a menos de ${product.name}`}>
            <Minus size={17} aria-hidden="true" />
          </button>
          <span className="w-7 text-center font-semibold tabular-nums" aria-label={`Quantidade ${item.quantity}`}>
            {item.quantity}
          </span>
          <button type="button" className={step} disabled={item.quantity === MAX_EACH} onClick={() => change(item, item.quantity + 1)} aria-label={`Mais uma de ${product.name}`}>
            <Plus size={17} aria-hidden="true" />
          </button>
          <button type="button" onClick={onRemove} aria-label={`Tirar ${product.name} da sacola`} className="elo ml-auto text-[0.9375rem] text-cinza underline">
            Tirar
          </button>
        </div>
      </div>
    </li>
  );
}

export function BagDialog() {
  const { items, open, setOpen, change, replace } = useBag();
  const [delivery, setDelivery] = useState('retirar');
  const [removed, setRemoved] = useState(null);
  const [sent, setSent] = useState(false);
  const close = () => {
    setOpen(false);
    setRemoved(null);
    setSent(false);
  };

  return (
    <Dialog open={open} onClose={close} shape="lado" title="Sua sacola">
      <div className="flex h-full flex-col">
        <DialogTitle onClose={close}>Sua sacola</DialogTitle>
        {removed ? (
          <p className="chegar flex items-center justify-between bg-ceu px-6">
            Peça tirada.
            <button
              type="button"
              className="elo font-semibold underline"
              onClick={() => {
                replace(removed);
                setRemoved(null);
              }}
            >
              Desfazer
            </button>
          </p>
        ) : null}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6 pb-20">
            <p className="text-lg">Vazia por enquanto. Escolha as peças e mande a lista pronta para a loja pelo WhatsApp.</p>
            <Link to="/masculino" onClick={close} className="botao botao-tinta">
              Ver as peças
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6" aria-label="Peças na sacola">
              {items.map((item) => (
                <Line
                  key={`${item.slug}|${item.size}`}
                  item={item}
                  onRemove={() => {
                    setRemoved(items);
                    change(item, 0);
                  }}
                />
              ))}
            </ul>
            <div className="space-y-4 border-t-2 border-tinta px-6 pb-6 pt-5">
              <fieldset className="grid grid-cols-2 border-2 border-tinta">
                <legend className="sr-only">Como você quer receber</legend>
                {DELIVERY.map(([id, label]) => (
                  <label
                    key={id}
                    className={`flex min-h-[3rem] cursor-pointer items-center justify-center font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marinho ${
                      delivery === id ? 'bg-tinta text-white' : 'hover:bg-ceu'
                    }`}
                  >
                    <input type="radio" name="entrega" className="sr-only" checked={delivery === id} onChange={() => setDelivery(id)} />
                    {label}
                  </label>
                ))}
              </fieldset>
              <a href={whatsappUrl(bagMessage(items, Object.fromEntries(products.map((p) => [p.slug, p.name])), delivery))} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} className="botao botao-whats w-full">
                Mandar para a loja no WhatsApp
              </a>
              {sent ? (
                <button
                  type="button"
                  className="elo w-full justify-center font-semibold"
                  onClick={() => {
                    replace([]);
                    setSent(false);
                  }}
                >
                  Já mandei, esvaziar a sacola
                </button>
              ) : (
                <p className="text-center text-[0.9375rem] text-cinza">Você não paga nada aqui. A loja confirma a peça e o valor.</p>
              )}
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
