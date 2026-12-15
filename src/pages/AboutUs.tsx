import { PageShell, PageHero, Reveal, SectionHead } from '../components/ui';
import PersonCard from '../components/PersonCard';
import { TEAM, LINKS } from '../data';
import { IcTeam, IcCap, IcPin, IcOut } from '../components/icons';

export default function AboutUs() {
  const [p1, p2, ...rest] = TEAM;
  return (
    <PageShell>
      <PageHero
        eyebrow="About · The people behind CDF MAC"
        eyebrowIcon={IcTeam}
        title="Meet our team."
        intro="The individuals working together to create meaningful change through the CDF MAC Chapter."
      />

      <section className="pb-24 sm:pb-28">
        <div className="wrap">
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
            {[p1, p2].map((p, n) => (
              <Reveal key={p.name} delay={n * 120}><PersonCard p={p} big /></Reveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {rest.map((p, n) => (
              <Reveal key={p.name} delay={(n % 4) * 90}><PersonCard p={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sky-tint/70 py-24 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-5xl shadow-lift">
            <img src="/images/college/1.jpg" alt="Maharaja Agrasen College campus" className="h-full w-full object-cover" />
          </Reveal>
          <div>
            <SectionHead eyebrow="Our institution" title="A place to learn, grow and create impact." />
            <Reveal delay={100} className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              <p>
                Maharaja Agrasen College, established in 1994, is a constituent college of the University of Delhi,
                committed to quality education and academic excellence.
              </p>
              <p>
                Its diverse student body and dedicated faculty create an enriching learning environment. The college
                offers undergraduate programs in Science, Commerce and Humanities, with a focus on holistic
                development through academics, extra-curricular activities and community engagement.
              </p>
            </Reveal>
            <Reveal delay={180} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <span className="inline-flex items-center gap-2 text-[15px] font-bold"><IcCap size={18} className="text-sky" /> University of Delhi</span>
              <a href={LINKS.maps} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[15px] font-bold underline-offset-4 hover:underline">
                <IcPin size={18} className="text-leaf-deep" /> Vasundhara Enclave, Delhi <IcOut size={14} weight="bold" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
