import React, { useState } from 'react';
import { categoryOf } from '../data/storeData';
import { useBag } from '../lib/bag-context';
import { flyToBag } from '../lib/motion.js';
import { Dialog, DialogTitle } from './Dialog';
import { SizeChoice } from './SizeChoice';

export const sizeNote = (size) => (size && size !== '?' ? `, tamanho ${size},` : '');

export function SizeDialog({ product, open, onClose, photo }) {
  const { add } = useBag();
  const [size, setSize] = useState('');
  const [tries, setTries] = useState(0);

  const confirm = () => {
    if (!size) {
      setTries(tries + 1);
      return;
    }
    onClose();
    flyToBag(photo());
    add([{ slug: product.slug, size, quantity: 1 }], `${product.name}${sizeNote(size)} está na sacola.`);
  };

  return (
    <Dialog open={open} onClose={onClose} shape="meio" title={`Escolher tamanho de ${product.name}`}>
      <DialogTitle onClose={onClose}>{product.name}</DialogTitle>
      <div className="space-y-6 px-6 pb-8">
        <SizeChoice key={tries} legend="Qual é o seu tamanho?" sizes={categoryOf(product).sizes} value={size} onChange={setSize} wrong={tries > 0 && !size} />
        <button type="button" className="botao botao-tinta w-full" onClick={confirm}>
          Pôr na sacola
        </button>
      </div>
    </Dialog>
  );
}
