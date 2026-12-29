import React, { useEffect, useState } from 'react';
import { business } from '../data/storeData';
import { openNow } from '../lib/hours.js';

export function OpenNow({ className = '' }) {
  const [state, setState] = useState(() => openNow(business.hours));
  useEffect(() => {
    const timer = setInterval(() => setState(openNow(business.hours)), 60_000);
    return () => clearInterval(timer);
  }, []);
  if (!state.text) return null;
  return (
    <p className={`flex items-center gap-2.5 font-semibold ${className}`}>
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${state.open ? 'bg-[#3fbf77]' : 'bg-[#e0705f]'}`} />
      {state.text}
    </p>
  );
}
