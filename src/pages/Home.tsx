import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';
import Backdrop, { Contours } from '../components/Backdrop';
import { Reveal, SectionHead, IconTile } from '../components/ui';
import { SCOPE, SDGS, SDG_LOGO, TESTIMONIALS, PODCASTS } from '../data';
import {
  IcArrow, IcCaretL, IcCaretR, IcMegaphone, IcPen, IcNetwork, IcPodcast, IcReport, IcLibrary, IcTeam,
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

/* Your original testimonial section, restored as it was on cdfmac.com:
   same background, heading, card sizes, pop animation, arrows and dots. */
function Testimonials() {
  const n = TESTIMONIALS.length;
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const go = (d: number) => setI((p) => (p + d + n) % n);
  const at = (o: number) => TESTIMONIALS[(i + o + n) % n];

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 10000);
    return () => clearInterval(t);
  }, [n]);

  const arrow =
    'absolute z-30 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md transition-all duration-300 hover:scale-110 hover:bg-gray-50 hover:shadow-lg md:h-12 md:w-12';

  return (
    <section className="relative w-full overflow-hidden bg-[#f8f8f6] py-20 md:py-24">
      <Contours />
      <div className="pointer-events-none absolute -top-24 right-[-100px] h-[300px] w-[430px] rotate-[12deg] rounded-[35%_5%_30%_10%] bg-[#318bc1] md:right-[-60px] md:h-[390px] md:w-[600px]" />
      <div className="pointer-events-none absolute bottom-[-180px] left-[-100px] h-[300px] w-[480px] rotate-[-8deg] rounded-[10%_35%_5%_30%] bg-[#8bc21f] md:left-[-40px] md:h-[390px] md:w-[650px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">Testimonials</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#5c438c]" />
        </div>

        <div
          className="relative flex items-center justify-center"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current !== null) {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            }
            touch.current = null;
          }}
        >
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={`${arrow} left-0 md:left-2 lg:left-6 xl:left-10`}>
            <IcCaretL size={22} weight="bold" />
          </button>

          <div className="relative flex min-h-[430px] w-full items-center justify-center md:min-h-[560px]">
            <div className="absolute left-[4%] z-10 hidden w-[290px] scale-[0.82] opacity-60 transition-all duration-1000 ease-in-out lg:block xl:left-[7%] xl:w-[320px]">
              <img src={at(-1)} alt="Previous testimonial" className="block h-auto w-full rounded-2xl shadow-lg" />
            </div>

            <div
              key={i}
              className="relative z-20 w-[82vw] max-w-[430px] animate-[testimonialPop_900ms_cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_20px_35px_rgba(0,0,0,0.18)] md:w-[430px] lg:w-[450px]"
            >
              <img src={at(0)} alt={`Testimonial ${i + 1}`} className="block h-auto w-full rounded-2xl" />
            </div>

            <div className="absolute right-[4%] z-10 hidden w-[290px] scale-[0.82] opacity-60 transition-all duration-1000 ease-in-out lg:block xl:right-[7%] xl:w-[320px]">
              <img src={at(1)} alt="Next testimonial" className="block h-auto w-full rounded-2xl shadow-lg" />
            </div>
          </div>

          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={`${arrow} right-0 md:right-2 lg:right-6 xl:right-10`}>
            <IcCaretR size={22} weight="bold" />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 md:mt-10">
          {TESTIMONIALS.map((src, k) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Show testimonial ${k + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${i === k ? 'w-8 bg-[#5c438c]' : 'w-2 bg-gray-300 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes testimonialPop {
          0% { opacity: 0; transform: scale(0.88) translateY(20px); }
          45% { opacity: 1; transform: scale(1.04) translateY(-5px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
}
