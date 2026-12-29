import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { BagProvider } from './lib/bag-context';
import { RouterProvider } from './lib/router';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider>
      <BagProvider>
        <App />
      </BagProvider>
    </RouterProvider>
  </React.StrictMode>,
);
