import { Link } from 'react-router-dom';
import { PageShell, PageHero, Reveal, SectionHead } from '../components/ui';
import PersonCard from '../components/PersonCard';
import { FOUNDERS } from '../data';
import { IcSeed, IcArrow } from '../components/icons';

export default function TheFoundingTeam() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About · The founding team"
        eyebrowIcon={IcSeed}
        title="Where it all began."
        intro="The team that drove the vision, leadership and growth of the CDF MAC Chapter."
      />

      <section className="pb-20 sm:pb-24">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 border-t border-line pt-10 sm:flex-row sm:items-end">
            <SectionHead eyebrow="Leadership" title="The founders." />
            <Reveal delay={100}>
              <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft">
                The three who set up the chapter and led it through its first years.
              </p>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {FOUNDERS.leadership.map((p, n) => (
              <Reveal key={p.name} delay={n * 120} className={n === 2 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2 sm:px-2.5 lg:col-span-1 lg:w-full lg:px-0' : ''}>
                <PersonCard p={p} big />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Core team" title="The people who built it with them." />
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {FOUNDERS.core.map((p, n) => (
              <Reveal key={p.name} delay={n * 80}><PersonCard p={p} /></Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-4xl bg-leaf-tint p-7 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-xl text-xl font-extrabold leading-snug">The chapter they started is now run by a new team.</p>
            <Link to="/about-us" className="btn-ink shrink-0">Meet the current team <IcArrow size={16} weight="bold" /></Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
