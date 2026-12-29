import React from 'react';

/** Tamanhos como botões. "Não sei" também é resposta: a loja ajuda. */
export function SizeChoice({ legend, sizes, value, onChange, wrong = false }) {
  return (
    <fieldset className={`min-w-0 ${wrong ? 'negar' : ''}`}>
      <legend className="mb-3 font-semibold">
        {legend} {wrong ? <span className="font-normal text-alerta">Escolha um</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {[...sizes, '?'].map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={value === size}
            onClick={() => onChange(value === size ? '' : size)}
            className={`min-h-[3rem] min-w-[3.25rem] border-2 px-4 font-semibold transition-[background-color,color,transform] active:translate-y-0.5 ${
              value === size ? 'border-tinta bg-tinta text-white' : 'border-linha bg-white hover:border-tinta'
            }`}
          >
            {size === '?' ? 'Não sei' : size}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
