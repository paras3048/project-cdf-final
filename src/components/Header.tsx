import { useEffect, useState, type ElementType } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../data';
import {
  IcCaret, IcPodcast, IcReport, IcLibrary, IcOrg, IcTeam, IcSeed, IcArrow, IcMenu, IcClose, IcHome, IcMail,
} from './icons';

const ICONS: Record<string, ElementType> = {
  podcast: IcPodcast, report: IcReport, library: IcLibrary, org: IcOrg, team: IcTeam, seed: IcSeed,
};

type Item = (typeof NAV.knowledge)[number] | (typeof NAV.about)[number];

function Dropdown({ label, items, open, setOpen, active }: {
  label: string; items: readonly Item[]; open: boolean; setOpen: (v: boolean) => void; active: boolean;
}) {
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-semibold transition ${
          active ? 'bg-ink text-white' : 'text-ink hover:bg-ink/5'
        }`}
      >
        {label}
        <IcCaret size={14} weight="bold" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 transition duration-300 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="rounded-3xl bg-white p-2 shadow-lift ring-1 ring-black/5">
          {items.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <Link
                key={it.to}
                to={it.to}
                className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-paper"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-tint text-leaf-deep transition group-hover:bg-leaf group-hover:text-ink">
                  <Icon size={22} />
                </span>
                <span className="flex-1">
                  <span className="block text-[15px] font-bold text-ink">{it.label}</span>
                  <span className="block text-[13px] text-ink-mute">{it.sub}</span>
                </span>
                <IcArrow size={16} weight="bold" className="-translate-x-2 text-ink-mute opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [kOpen, setKOpen] = useState(false);
  const [aOpen, setAOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setMenu(false); setKOpen(false); setAOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
  }, [menu]);

  const inK = NAV.knowledge.some((i) => i.to === pathname);
  const inA = NAV.about.some((i) => i.to === pathname);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        className={`flex items-center justify-between rounded-full bg-white/75 ring-1 ring-white/80 backdrop-blur-xl transition-all duration-500 ease-out ${
          scrolled
            ? 'w-full max-w-[860px] py-1.5 pl-1.5 pr-1.5 shadow-glass'
            : 'w-full max-w-[1240px] py-2 pl-2 pr-2 shadow-[0_4px_24px_-8px_rgba(13,36,51,.12)]'
        }`}
      >
        <Link to="/" className="flex items-center gap-3 rounded-full pr-3" aria-label="CDF MAC Chapter home">
          <span className={`grid place-items-center overflow-hidden rounded-full bg-white ring-1 ring-line transition-all duration-500 ${scrolled ? 'h-10 w-10' : 'h-12 w-12'}`}>
            <img src="/images/logo/1.png" alt="" className="h-full w-full scale-110 object-contain" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-extrabold">CDF MAC</span>
            <span className={`block text-[12px] font-medium text-ink-mute transition-all duration-500 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-5 opacity-100'}`}>
              Connecting Dreams Foundation
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-[15px] font-semibold transition ${isActive ? 'bg-ink text-white' : 'text-ink hover:bg-ink/5'}`
            }
          >
            Home
          </NavLink>
          <Dropdown label="Knowledge Hub" items={NAV.knowledge} open={kOpen} setOpen={setKOpen} active={inK} />
          <Dropdown label="About" items={NAV.about} open={aOpen} setOpen={setAOpen} active={inA} />
        </div>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-leaf hidden !py-2.5 md:inline-flex">
            Contact us
            <IcArrow size={16} weight="bold" />
          </Link>
          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-3.5 text-[14px] font-bold text-white md:hidden"
          >
            Menu <IcMenu size={18} weight="bold" />
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${menu ? 'visible' : 'invisible'}`}
        aria-hidden={!menu}
      >
        <div
          onClick={() => setMenu(false)}
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${menu ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          className={`absolute inset-x-3 bottom-3 max-h-[88vh] overflow-y-auto rounded-4xl bg-white p-3 shadow-lift transition duration-500 ease-out ${
            menu ? 'translate-y-0' : 'translate-y-[110%]'
          }`}
        >
          <div className="flex items-center justify-between px-2 pb-2 pt-1">
            <span className="text-sm font-bold text-ink-mute">Navigate</span>
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-paper">
              <IcClose size={18} weight="bold" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { to: '/', label: 'Home', icon: IcHome },
              { to: '/contact', label: 'Contact', icon: IcMail },
            ].map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={`flex items-center gap-3 rounded-2xl p-4 font-bold ${pathname === to ? 'bg-ink text-white' : 'bg-paper'}`}>
                <Icon size={22} /> {label}
              </Link>
            ))}
          </div>
          {[
            { label: 'Knowledge Hub', items: NAV.knowledge },
            { label: 'About', items: NAV.about },
          ].map((g) => (
            <div key={g.label} className="mt-4">
              <p className="px-2 pb-2 text-[13px] font-bold text-ink-mute">{g.label}</p>
              <div className="overflow-hidden rounded-2xl bg-paper">
                {g.items.map((it) => {
                  const Icon = ICONS[it.icon];
                  return (
                    <Link key={it.to} to={it.to} className={`flex items-center gap-3 border-b border-white p-3.5 last:border-0 ${pathname === it.to ? 'bg-leaf-tint' : ''}`}>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-leaf-deep"><Icon size={20} /></span>
                      <span>
                        <span className="block font-bold">{it.label}</span>
                        <span className="block text-[13px] text-ink-mute">{it.sub}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
