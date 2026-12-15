import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import { IconProvider } from './components/ui';

import Home from './pages/Home';
import Resources from './pages/Resources';
import Podcast from './pages/Podcast';
import ImpactReport from './pages/ImpactReport';
import AboutCDF from './pages/AboutCDF';
import AboutUs from './pages/AboutUs';
import TheFoundingTeam from './pages/TheFoundingTeam';
import Contact from './pages/Contact';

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
        <div className="flex min-h-screen w-full flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/podcast" element={<Podcast />} />
              <Route path="/impact-report" element={<ImpactReport />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/about-cdf" element={<AboutCDF />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/the-founding-team" element={<TheFoundingTeam />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Shell>
    </IconProvider>
  );
}
