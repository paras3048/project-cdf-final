import { Link } from 'react-router-dom';
import Backdrop from './Backdrop';
import { LINKS, NAV } from '../data';
import { IcOut, IcArrow } from './icons';
import { LinkedInLogo, InstagramLogo, YouTubeLogo, GmailLogo, GoogleMapsLogo } from './BrandLogos';

const SOCIAL = [
  { href: LINKS.linkedin, label: 'LinkedIn', sub: 'Follow our journey', icon: LinkedInLogo },
  { href: LINKS.instagram, label: 'Instagram', sub: '@cdfmac', icon: InstagramLogo },
  { href: LINKS.youtube, label: 'YouTube', sub: 'Watch our stories', icon: YouTubeLogo },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-paper">
      <Backdrop variant="footer" />
      <div className="wrap pb-8 pt-16 sm:pt-20">
        {/* CTA */}
        <div className="flex flex-col justify-between gap-8 rounded-4xl bg-ink p-7 text-white sm:rounded-5xl sm:p-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-bold text-leaf">Have an idea worth connecting?</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] sm:text-[40px]">
              Let's turn conversations into collaborations.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-leaf hover:!bg-white">
              Get in touch <IcArrow size={16} weight="bold" />
            </Link>
            <a href={`mailto:${LINKS.email}`} className="btn break-all bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20">
              <GmailLogo size={18} /> {LINKS.email}
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <img src="/images/logo/1.png" alt="" className="h-14 w-14 rounded-2xl bg-white object-contain ring-1 ring-line" />
              <span>
                <span className="block text-lg font-extrabold">Connecting Dreams Foundation</span>
                <span className="block text-sm text-ink-mute">Maharaja Agrasen College Chapter</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Connecting ideas, people and purpose to create meaningful impact through the CDF MAC Chapter.
            </p>
            <a href={LINKS.maps} target="_blank" rel="noreferrer" className="group mt-6 flex w-full max-w-sm items-center gap-3 rounded-2xl bg-white p-3 pr-4 ring-1 ring-line transition hover:ring-ink">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper"><GoogleMapsLogo size={24} /></span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[15px] font-bold">Maharaja Agrasen College</span>
                <span className="block text-[13px] text-ink-mute">University of Delhi</span>
              </span>
              <IcOut size={16} weight="bold" className="shrink-0 text-ink-mute transition group-hover:text-ink" />
            </a>
          </div>

          <FooterCol title="Explore" links={[
            { to: '/', label: 'Home' },
            ...NAV.about.map((i) => ({ to: i.to, label: i.label })),
            { to: '/contact', label: 'Contact Us' },
          ]} />
          <FooterCol title="Knowledge Hub" links={NAV.knowledge.map((i) => ({ to: i.to, label: i.label }))} />

          <div className="col-span-2 lg:col-span-1">
            <p className="text-sm font-bold text-ink">Connect</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {SOCIAL.map(({ href, label, sub, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line transition hover:ring-ink">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-paper transition group-hover:scale-105">
                      <Icon size={22} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-bold">{label}</span>
                      <span className="block text-[13px] text-ink-mute">{sub}</span>
                    </span>
                    <IcOut size={16} weight="bold" className="text-ink-mute transition group-hover:text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[13px] text-ink-mute sm:flex-row">
          <p>© {new Date().getFullYear()} Connecting Dreams Foundation · MAC Chapter</p>
          <p>Made with care by the students of Maharaja Agrasen College</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="text-sm font-bold text-ink">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="text-[15px] text-ink-soft transition hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
