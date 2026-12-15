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
      <section className="pb-20">
        <div className="wrap">
          <Reveal><p className="text-sm font-bold text-leaf-deep">Leadership</p></Reveal>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FOUNDERS.leadership.map((p, n) => (
              <Reveal key={p.name} delay={n * 120}><PersonCard p={p} big /></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Core team" title="The people who built it with them." />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
            {FOUNDERS.core.map((p, n) => (
              <Reveal key={p.name} delay={n * 80}><PersonCard p={p} /></Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-4xl bg-leaf-tint p-8 sm:flex-row sm:items-center">
            <p className="max-w-xl text-xl font-extrabold leading-snug">The chapter they started is now run by a new team.</p>
            <Link to="/about-us" className="btn-ink">Meet the current team <IcArrow size={16} weight="bold" /></Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
