import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, MemoryRouter, useLocation } from 'react-router-dom';

import Layout from './Layout';
import { IconProvider } from './components/ui';

/*
 * Preview builds (VITE_PREVIEW=1) are hosted where only "#name" hashes
 * work, so routes are kept in memory and mirrored to the hash.
 * Production uses normal URLs, unchanged.
 */
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';

function HashSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const name = pathname === '/' ? 'home' : pathname.slice(1);
    if (location.hash.slice(1) !== name) history.replaceState(null, '', `#${name}`);
  }, [pathname]);
  return null;
}

function Shell({ children }: { children: ReactNode }) {
  if (!PREVIEW) return <BrowserRouter>{children}</BrowserRouter>;
  const h = location.hash.slice(1);
  const start = !h || h === 'home' ? '/' : `/${h}`;
  return (
    <MemoryRouter initialEntries={[start]}>
      <HashSync />
      {children}
    </MemoryRouter>
  );
}

export default function App() {
  return (
    <IconProvider>
      <Shell>
        <Layout />
      </Shell>
    </IconProvider>
  );
}
