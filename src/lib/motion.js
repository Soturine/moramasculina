/** A pessoa pediu menos movimento no aparelho dela. */
export const calmMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A foto tocada vira a foto grande da peça. Só uma por vez pode ter o nome. */
export function carryPhoto(photo) {
  for (const old of document.querySelectorAll('[data-foto-da-peca]')) old.style.viewTransitionName = 'none';
  if (photo) photo.style.viewTransitionName = 'peca';
}

/** A foto encolhe até a sacola, para mostrar aonde a peça foi. */
export function flyToBag(photo, delay = 0) {
  const target = document.querySelector('[data-sacola]');
  if (!photo || !target || calmMotion()) return;
  const a = photo.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const copy = photo.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  Object.assign(copy.style, {
    position: 'fixed',
    left: `${a.left}px`,
    top: `${a.top}px`,
    width: `${a.width}px`,
    height: `${a.height}px`,
    zIndex: 90,
    margin: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
    viewTransitionName: 'none',
  });
  document.body.append(copy);
  const x = b.left + b.width / 2 - (a.left + a.width / 2);
  const y = b.top + b.height / 2 - (a.top + a.height / 2);
  copy
    .animate(
      [
        { transform: 'none' },
        { transform: 'scale(.55)', offset: 0.35 },
        { transform: `translate(${x}px, ${y}px) scale(.05)` },
      ],
      { duration: 560, delay, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'backwards' },
    )
    .finished.finally(() => copy.remove());
}
