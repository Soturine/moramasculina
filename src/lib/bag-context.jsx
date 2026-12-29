import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct } from '../data/storeData';
import { addItems, countItems, readBag, setQuantity } from './bag.js';

const KEY = 'mora-masculina-sacola';
const BagContext = createContext(null);
const stored = () => {
  try {
    // Peça que saiu do site sai da sacola também.
    return readBag(localStorage.getItem(KEY)).filter((item) => findProduct(item.slug));
  } catch {
    return [];
  }
};

export function BagProvider({ children }) {
  const [items, setItems] = useState(stored);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const onStorage = (event) => event.key === KEY && setItems(stored());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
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
