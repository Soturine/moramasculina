import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/** Janela nativa: Esc fecha, o foco fica dentro e volta para quem a abriu. */
export function Dialog({ open, onClose, shape, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className={`janela janela-${shape}`}
    >
      {children}
    </dialog>
  );
}

export function DialogTitle({ children, onClose }) {
  return (
    <div className="flex items-start justify-between gap-4 px-6 pb-3 pt-6">
      <h2 className="text-[1.75rem]">{children}</h2>
      <button type="button" onClick={onClose} aria-label="Fechar" className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center hover:bg-ceu">
        <X size={22} aria-hidden="true" />
      </button>
    </div>
  );
}
