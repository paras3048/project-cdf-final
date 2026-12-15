import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Seo from './components/Seo';

import Home from './pages/Home';
import Resources from './pages/Resources';
import Podcast from './pages/Podcast';
import ImpactReport from './pages/ImpactReport';
import AboutCDF from './pages/AboutCDF';
import AboutUs from './pages/AboutUs';
import TheFoundingTeam from './pages/TheFoundingTeam';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

/* Header, routes and footer. Wrapped in a router by App (browser) or
   entry-server (build-time prerender). */
export default function Layout() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Seo />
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
