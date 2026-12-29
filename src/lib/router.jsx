import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { calmMotion } from './motion.js';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const RouterContext = createContext(null);

const read = () => ({
  path: (window.location.pathname.slice(base.length).replace(/\/+$/, '') || '/'),
  search: new URLSearchParams(window.location.search),
  key: window.history.state?.key ?? 'inicio',
});

/** Endereços de verdade: dá para voltar, abrir em outra aba e mandar o link. */
export function RouterProvider({ children }) {
  const [location, setLocation] = useState(read);
  const scrolls = useRef(new Map());
  const restore = useRef(null);

  const show = useCallback((animate) => {
    const update = () => flushSync(() => setLocation(read()));
    if (animate && document.startViewTransition && !calmMotion()) document.startViewTransition(update);
    else update();
  }, []);

  const navigate = useCallback(
    (to, { replace = false } = {}) => {
      scrolls.current.set(window.history.state?.key ?? 'inicio', window.scrollY);
      const state = { key: replace ? (window.history.state?.key ?? 'inicio') : crypto.randomUUID() };
      window.history[replace ? 'replaceState' : 'pushState'](state, '', base + to);
      restore.current = replace ? null : 0;
      show(!replace);
    },
    [show],
  );

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onPop = () => {
      restore.current = scrolls.current.get(window.history.state?.key ?? 'inicio') ?? 0;
      show(true);
    };
    const onScroll = () => scrolls.current.set(window.history.state?.key ?? 'inicio', window.scrollY);
    window.addEventListener('popstate', onPop);
    window.addEventListener('scrollend', onScroll);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('scrollend', onScroll);
    };
  }, [show]);

  useLayoutEffect(() => {
    if (restore.current !== null) window.scrollTo({ top: restore.current, behavior: 'instant' });
    restore.current = null;
  }, [location]);

  const value = useMemo(() => ({ ...location, navigate }), [location, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, onClick, children, ...props }) {
  const { navigate, path } = useRouter();
  return (
    <a
      href={base + to}
      aria-current={path === to.split('?')[0] ? 'page' : undefined}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
