import type { ElementType, ReactNode } from 'react';
import { PageShell, PageHero, Reveal, IconTile } from '../components/ui';
import { LINKS } from '../data';
import { IcMail, IcPin, IcPhone, IcCalendar, IcOut, IcArrow } from '../components/icons';
import { LinkedInLogo, InstagramLogo, YouTubeLogo, GmailLogo } from '../components/BrandLogos';

const PHONES = [
  { num: '+91 97170 62028', tel: '+919717062028', who: 'Medhansh, Co-President' },
  { num: '+91 88005 20678', tel: '+918800520678', who: 'Yuvraj, Co-President' },
];

export default function Contact() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Let's connect"
        eyebrowIcon={IcMail}
        title="Contact us."
        intro="Have a question, an idea, or want to collaborate, volunteer or simply connect? We'd love to hear from you."
      >
        <a href={`mailto:${LINKS.email}`} className="btn-ghost"><GmailLogo size={18} /> {LINKS.email}</a>
        <a href={LINKS.calendly} target="_blank" rel="noreferrer" className="btn-ghost"><IcCalendar size={18} /> Book a meeting</a>
      </PageHero>

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div className="grid gap-5">
            <Item icon={IcPin} tone="leaf" title="Visit us" delay={0}>
              <p>Maharaja Agrasen College, Ganpati Mandir Marg,<br />Vasundhara Enclave, Delhi 110096, India</p>
              <a href={LINKS.maps} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-bold text-ink hover:text-sky">Open in Maps <IcOut size={14} weight="bold" /></a>
            </Item>
            <Item icon={IcPhone} tone="sky" title="Call us" delay={80}>
              <div className="grid gap-3 sm:grid-cols-2">
                {PHONES.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="rounded-2xl bg-paper p-4 transition hover:bg-sky-tint">
                    <span className="block text-[16px] font-bold text-ink">{p.num}</span>
                    <span className="text-[13px]">{p.who}</span>
                  </a>
                ))}
              </div>
            </Item>
            <Item icon={GmailLogo} tone="sun" title="Email us" delay={160}>
              <a href={`mailto:${LINKS.email}`} className="text-[17px] font-bold text-ink hover:text-sky">{LINKS.email}</a>
            </Item>
            <Reveal delay={240}>
              <a href={LINKS.calendly} target="_blank" rel="noreferrer" className="group flex items-center gap-5 rounded-4xl bg-ink p-6 text-white transition hover:bg-sky sm:p-7">
                <IconTile icon={IcCalendar} tone="ink" size="lg" />
                <span className="flex-1">
                  <span className="block text-xl font-extrabold">Schedule a meeting</span>
                  <span className="text-[15px] text-white/70">Pick a time with our team on Calendly</span>
                </span>
                <IcArrow size={22} weight="bold" className="transition group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="card relative min-h-[420px] overflow-hidden p-2">
            <iframe
              title="Maharaja Agrasen College on Google Maps"
              src={LINKS.mapsEmbed}
              className="h-full min-h-[404px] w-full rounded-[1.6rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute left-6 top-6 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-card backdrop-blur">
              <img src="/images/logo/1.png" alt="" className="h-10 w-10 rounded-xl object-contain" />
              <span>
                <span className="block text-[15px] font-bold">Maharaja Agrasen College</span>
                <span className="block text-[13px] text-ink-mute">University of Delhi</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="wrap mt-5">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-4xl bg-white p-6 shadow-card">
            <p className="font-bold">Follow the chapter</p>
            <div className="flex flex-wrap gap-2">
              {[
                { href: LINKS.linkedin, label: 'LinkedIn', icon: LinkedInLogo },
                { href: LINKS.instagram, label: 'Instagram', icon: InstagramLogo },
                { href: LINKS.youtube, label: 'YouTube', icon: YouTubeLogo },
              ].map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-ghost !py-2.5"><Icon size={18} /> {label}</a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

function Item({ icon, tone, title, children, delay }: {
  icon: ElementType; tone: 'leaf' | 'sky' | 'sun'; title: string; children: ReactNode; delay: number;
}) {
  return (
    <Reveal delay={delay} className="card flex gap-5 p-6 sm:p-7">
      <IconTile icon={icon} tone={tone} />
      <div className="flex-1 text-[15px] leading-relaxed text-ink-soft">
        <h3 className="mb-2 text-lg font-extrabold text-ink">{title}</h3>
        {children}
      </div>
    </Reveal>
  );
}
