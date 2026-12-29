import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { connected, findProduct, sizesOf } from '../data/storeData';
import { addItems, countItems, readBag, setQuantity } from './bag.js';

const KEY = 'mora-masculina-sacola';
const BagContext = createContext(null);
const raw = () => {
  try {
    return readBag(localStorage.getItem(KEY));
  } catch {
    return [];
  }
};
/** Peça que saiu do site, ou tamanho que acabou, sai da sacola também. */
const still = (item) => {
  const product = findProduct(item.slug);
  return product && (!connected || !item.size || item.size === '?' || sizesOf(product).includes(item.size));
};
const stored = () => raw().filter(still);
const sold = () => {
  const gone = connected ? raw().filter((item) => findProduct(item.slug) && !still(item)).length : 0;
  return gone ? 'Um tamanho que estava na sua sacola acabou na loja.' : '';
};

export function BagProvider({ children }) {
  const [items, setItems] = useState(stored);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(sold);

  useEffect(() => {
    const onStorage = (event) => event.key === KEY && setItems(stored());
    const onStock = () => {
      setItems(stored());
      setNotice(sold());
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('mora-estoque', onStock);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('mora-estoque', onStock);
    };
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const value = useMemo(() => {
    const save = (next) => {
      setItems(next);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* sem armazenamento, a sacola vale só nesta visita */
      }
    };
    return {
      items,
      count: countItems(items),
      open,
      setOpen,
      notice,
      add(list, message) {
        save(addItems(items, list));
        setNotice(message);
      },
      change: (item, quantity) => save(setQuantity(items, item, quantity)),
      replace: save,
    };
  }, [items, open, notice]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export const useBag = () => useContext(BagContext);
