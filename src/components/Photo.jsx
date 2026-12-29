import React, { forwardRef } from 'react';
import { imageUrl } from '../data/storeData';

/** `zoom` aproxima o pedaço da foto que mostra a peça, em torno do `focus`. */
export const Photo = forwardRef(function Photo({ product, className = '', eager = false, decorative = false, viewName, ...props }, ref) {
  return (
    <div ref={ref} className={`overflow-hidden bg-ceu ${className}`} {...(viewName ? { style: { viewTransitionName: viewName } } : {})} {...props}>
      <img
        src={imageUrl(product.photo)}
        alt={decorative ? '' : product.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
        style={{
          objectPosition: product.focus,
          ...(product.zoom ? { transform: `scale(${product.zoom})`, transformOrigin: product.focus } : {}),
        }}
      />
    </div>
  );
});
