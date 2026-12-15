import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';
import Backdrop from '../components/Backdrop';
import { Reveal, SectionHead, IconTile } from '../components/ui';
import { SCOPE, SDGS, SDG_LOGO, TESTIMONIALS, PODCASTS } from '../data';
import {
  IcArrow, IcBack, IcMegaphone, IcPen, IcNetwork, IcPodcast, IcReport, IcLibrary, IcTeam,
} from '../components/icons';

const SCOPE_ICONS = { gtm: IcMegaphone, media: IcPen, community: IcNetwork } as const;
const SCOPE_TONES = { gtm: 'leaf', media: 'sky', community: 'sun' } as const;

export default function Home() {
  return (
    <>
      <Slideshow />
      <Welcome />
      <SdgBand />
      <Scope />
      <TeamProfile />
      <KnowledgeTeaser />
      <Testimonials />
    </>
  );
}

function Welcome() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <Backdrop variant="section" solid={false} />
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <span className="eyebrow">Welcome to CDF MAC Chapter</span>
          <h2 className="h-section mt-6">Empowering change, one dream at a time.</h2>
          <p className="lead mt-6">
            At the Connecting Dreams Foundation (CDF), Maharaja Agrasen College Chapter, we believe in
            transforming lives through sustainable development, innovation and the power of young minds.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            We are committed to bridging the gap between challenges and solutions, enabling communities to
            achieve their dreams while creating opportunities for students to make a lasting impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about-us" className="btn-ink">
              Meet the chapter <IcArrow size={16} weight="bold" />
            </Link>
            <Link to="/impact-report" className="btn-ghost">Read our impact report</Link>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="grid h-[420px] grid-cols-6 grid-rows-6 gap-3 sm:h-[560px] sm:gap-4">
            <img src="/images/home/1.jpg" alt="Children reading together in a community class" className="col-span-4 col-start-1 row-span-4 row-start-1 h-full w-full rounded-4xl object-cover shadow-lift" />
            <img src="/images/home/DSC03443.JPG" alt="Students at a CDF MAC session" className="col-span-2 col-start-5 row-span-3 row-start-1 h-full w-full rounded-3xl object-cover shadow-card" />
            <img src="/images/home/2.jpg" alt="Classroom with students raising hands" className="col-span-2 col-start-5 row-span-3 row-start-4 h-full w-full rounded-3xl object-cover shadow-card" />
            <div className="col-span-4 col-start-1 row-span-2 row-start-5 flex items-center gap-4 rounded-3xl bg-ink p-4 text-white sm:p-6">
              <img src={SDG_LOGO} alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1" />
              <p className="text-[15px] font-bold leading-snug sm:text-lg">Every project starts from the UN Sustainable Development Goals</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SdgBand() {
  const row1 = SDGS.slice(0, 9);
  const row2 = SDGS.slice(9);
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHead
          dark
          eyebrow="What guides us"
          title="Seventeen goals. One chapter of students working on them."
          intro="Our work is mapped to the United Nations Sustainable Development Goals, from ending poverty to climate action and quality education."
        />
        <Reveal delay={100}>
          <img src={SDG_LOGO} alt="UN Sustainable Development Goals" className="h-24 w-auto rounded-2xl bg-white p-3" />
        </Reveal>
      </div>
      <div className="group mt-14 space-y-4">
        {[row1, row2].map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <div className={`flex w-max shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused] ${r ? 'animate-marqueeRev' : 'animate-marquee'}`}>
              {[...row, ...row, ...row, ...row].map((src, n) => (
                <img
                  key={n}
                  src={src}
                  alt={n < row.length ? `Sustainable Development Goal ${r * 9 + n + 1}` : ''}
                  aria-hidden={n >= row.length}
                  className="h-32 w-32 shrink-0 rounded-3xl object-cover transition duration-300 hover:-translate-y-1 sm:h-40 sm:w-40"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Scope() {
  return (
    <section className="relative isolate py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Scope of work"
            title="What our student teams deliver."
            intro="Three practices, run by students, for partners who need research, storytelling and reach."
          />
          <Reveal delay={100}>
            <Link to="/impact-report" className="btn-ghost">See the results <IcArrow size={16} weight="bold" /></Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SCOPE.map((s, n) => (
            <Reveal key={s.key} delay={n * 120} className="card group flex flex-col md:last:col-span-2 lg:last:col-span-1 p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8">
              <div className="flex items-center justify-between">
                <IconTile icon={SCOPE_ICONS[s.key as keyof typeof SCOPE_ICONS]} tone={SCOPE_TONES[s.key as keyof typeof SCOPE_TONES]} size="lg" />
              </div>
              <h3 className="mt-6 text-[24px] font-extrabold leading-tight">{s.title}</h3>
              <div className="mt-6 space-y-5 border-t border-line pt-6">
                {s.items.map((it) => (
                  <div key={it.name}>
                    <p className="text-[15px] font-bold">{it.name}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{it.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5 overflow-hidden rounded-4xl">
          <img src="/images/home/3.JPG" alt="Students at a CDF MAC classroom session" className="h-[260px] w-full object-cover sm:h-[380px]" />
        </Reveal>
      </div>
    </section>
  );
}

function TeamProfile() {
  return (
    <section className="relative isolate overflow-hidden bg-sky-tint py-24 sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <SectionHead
            eyebrow="Team profile"
            title="Experience our partners can count on."
            intro="Our members bring work and research experience across consulting, e-commerce, marketing and policy, from economics, science and the humanities."
          />
          <Reveal delay={100} className="mt-8 flex flex-wrap gap-3">
            <Link to="/about-us" className="btn-ink"><IcTeam size={18} /> Meet the team</Link>
            <Link to="/the-founding-team" className="btn-ghost">The founding team</Link>
          </Reveal>
        </div>
        <Reveal delay={150} className="card overflow-hidden p-3 sm:p-4">
          <img src="/images/fullsize/2.png" alt="Team profile: work experience, research experience, gender profile, work domains and educational background" className="w-full rounded-3xl" />
        </Reveal>
      </div>
    </section>
  );
}

function KnowledgeTeaser() {
  const cards = [
    { to: '/podcast', icon: IcPodcast, tone: 'leaf' as const, title: 'Podcast', text: `Scholar's Weekly: ${PODCASTS.length} conversations with changemakers.`, image: '/images/resources/7.jpg' },
    { to: '/impact-report', icon: IcReport, tone: 'sky' as const, title: 'Impact Report', text: 'A quantitative review of our client partnerships.', image: '/images/resources/12.png' },
    { to: '/resources', icon: IcLibrary, tone: 'sun' as const, title: 'Resources', text: 'Databases, toolkits and policy reports we curate.', image: '/images/resources/1.png' },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHead eyebrow="Knowledge Hub" title="Learn with us." intro="Conversations, reports and open resources from the chapter." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, n) => (
            <Reveal key={c.to} delay={n * 120}>
              <Link to={c.to} className="card group block overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="aspect-[4/3] overflow-hidden bg-paper">
                  <img src={c.image} alt="" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-start gap-4 p-6">
                  <IconTile icon={c.icon} tone={c.tone} />
                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold">{c.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-soft">{c.text}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper transition group-hover:bg-leaf">
                    <IcArrow size={16} weight="bold" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const n = TESTIMONIALS.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const go = (d: number) => setI((p) => (p + d + n) % n);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [i, paused]);

  /* position of each card relative to the active one: -2..2 shown */
  const place = (k: number) => {
    let d = k - i;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };
  const style = (d: number): React.CSSProperties => {
    const a = Math.abs(d);
    const x = a === 0 ? 0 : a === 1 ? 64 : 116;
    const scale = a === 0 ? 1 : a === 1 ? 0.8 : 0.64;
    return {
      transform: `translateX(${Math.sign(d) * x}%) scale(${scale})`,
      zIndex: 30 - a * 10,
      opacity: a > 2 ? 0 : a === 2 ? 0.55 : a === 1 ? 0.85 : 1,
      pointerEvents: a > 2 ? 'none' : 'auto',
    };
  };

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44 lg:pt-32">
      {/* the original testimonial background, kept as is */}
      <Backdrop variant="section" />
      <div className="wrap">
        <SectionHead align="center" eyebrow="Testimonials" title="In their words." intro="What members and founders say about building the chapter." />
      </div>

      <div
        className="relative mt-12 sm:mt-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; setPaused(true); }}
        onTouchEnd={(e) => {
          if (touch.current !== null) {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }
          touch.current = null; setPaused(false);
        }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Testimonials"
      >
        <div className="relative mx-auto aspect-[4/5] w-[68vw] max-w-[250px] sm:w-[300px] sm:max-w-none lg:w-[340px]">
          {TESTIMONIALS.map((src, k) => {
            const d = place(k);
            const a = Math.abs(d);
            return (
              <button
                key={src}
                type="button"
                onClick={() => d !== 0 && go(d)}
                aria-hidden={d !== 0}
                tabIndex={d === 0 ? 0 : -1}
                className={`absolute inset-0 origin-center transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${a === 2 ? 'hidden md:block' : ''} ${d === 0 ? 'cursor-default' : 'cursor-pointer'}`}
                style={style(d)}
              >
                <img
                  src={src}
                  alt={d === 0 ? `Testimonial ${k + 1} of ${n} from a CDF MAC member` : ''}
                  className={`h-full w-full rounded-3xl object-cover transition-shadow duration-700 ${d === 0 ? 'shadow-lift' : 'shadow-card'}`}
                  loading={a <= 2 ? 'eager' : 'lazy'}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-card ring-1 ring-line transition hover:bg-ink hover:text-white">
            <IcBack size={20} weight="bold" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((src, k) => (
              <button
                key={src}
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1}`}
                className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? 'w-7 bg-ink' : 'w-2.5 bg-ink/20 hover:bg-ink/40'}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-card transition hover:bg-leaf hover:text-ink">
            <IcArrow size={20} weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
}
