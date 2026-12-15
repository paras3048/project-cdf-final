import { PageShell, PageHero, Reveal, IconTile } from '../components/ui';
import { LINKS, SCOPE } from '../data';
import { LinkedInLogo } from '../components/BrandLogos';
import { IcReport, IcOut, IcMegaphone, IcPen, IcNetwork } from '../components/icons';

const ICONS = [IcMegaphone, IcPen, IcNetwork];

export default function ImpactReport() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Knowledge Hub · Impact Report"
        eyebrowIcon={IcReport}
        title="Impact Report"
        intro="A quantitative review of our strategy, content and capacity-building engagements across our client partnerships."
      />
      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <Reveal className="grid overflow-hidden rounded-5xl bg-ink text-white shadow-lift lg:grid-cols-[.9fr_1.1fr]">
            <div className="bg-[#111] p-6 sm:p-10">
              <img src="/images/resources/12.png" alt="Cover of the CDF MAC Chapter Impact Report" className="mx-auto w-full max-w-[420px] rounded-2xl shadow-lift" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-sm font-bold text-leaf">CDF MAC Chapter</p>
              <h2 className="mt-3 text-[34px] font-extrabold leading-[1.05] sm:text-[48px]">Our impact, in numbers and stories.</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/75">
                The report covers what our student teams delivered for partners, the work behind it and what
                changed as a result. Read the full report on LinkedIn.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={LINKS.impactReport} target="_blank" rel="noreferrer" className="btn-leaf hover:!bg-white">
                  <LinkedInLogo size={18} /> View the report <IcOut size={16} weight="bold" />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-20">
            <Reveal>
              <p className="text-sm font-bold text-leaf-deep">What the report covers</p>
              <h2 className="h-section mt-3 max-w-2xl">Three practices, one review.</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SCOPE.map((s, n) => (
                <Reveal key={s.key} delay={n * 100} className="card p-7">
                  <IconTile icon={ICONS[n]} tone={(['leaf', 'sky', 'sun'] as const)[n]} />
                  <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-ink-soft">{s.items.map((i) => i.name).join(' · ')}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
