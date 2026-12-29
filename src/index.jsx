import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { connected, loadCatalog } from './data/storeData';
import { BagProvider } from './lib/bag-context';
import { RouterProvider } from './lib/router';

const root = createRoot(document.getElementById('root'));
const show = () =>
  root.render(
    <React.StrictMode>
      <RouterProvider>
        <BagProvider>
          <App />
        </BagProvider>
      </RouterProvider>
    </React.StrictMode>,
  );

const STALE_MS = 2 * 60_000;

async function open() {
  if (!connected) return show();
  root.render(
    <p role="status" className="lamina grid min-h-svh place-items-center text-xl font-semibold text-white">
      Abrindo a loja…
    </p>,
  );
  await loadCatalog();
  show();
  // Quem volta para a aba depois de um tempo vê o estoque de agora.
  let read = Date.now();
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden || Date.now() - read < STALE_MS) return;
    read = Date.now();
    await loadCatalog();
    show();
    window.dispatchEvent(new Event('mora-estoque'));
  });
}

void open();
