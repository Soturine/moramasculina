import React from 'react';
import { useBag } from '../lib/bag-context';

export function Notice() {
  const { notice, setOpen } = useBag();
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-end sm:p-5">
      {notice ? (
        <p key={notice} className="chegar pointer-events-auto flex w-full items-center justify-between gap-5 border-t-2 border-placa bg-tinta px-5 py-3 text-white sm:w-auto sm:max-w-md">
          {notice}
          <button type="button" onClick={() => setOpen(true)} className="elo shrink-0 font-semibold text-placa underline">
            Ver sacola
          </button>
        </p>
      ) : null}
    </div>
  );
}
