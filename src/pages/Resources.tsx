import { PageShell, PageHero, Reveal } from '../components/ui';
import { RESOURCES } from '../data';
import { IcLibrary, IcNotion, IcOut } from '../components/icons';

export default function Resources() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Knowledge Hub · Resources"
        eyebrowIcon={IcLibrary}
        title="Resources"
        intro="Useful databases, tools, podcasts, reports and other resources, curated by the CDF MAC Chapter."
      />
      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, n) => (
            <Reveal key={r.link} delay={(n % 3) * 100}>
              <a href={r.link} target="_blank" rel="noreferrer" className="card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="m-3 mb-0 aspect-[16/11] overflow-hidden rounded-3xl bg-paper">
                  <img src={r.image} alt="" loading="lazy" className="h-full w-full object-contain p-6 transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 items-end justify-between gap-4 p-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-tint px-2.5 py-1 text-[12px] font-bold text-sky-deep">
                      <IcNotion size={14} weight="fill" /> {r.kind}
                    </span>
                    <h3 className="mt-3 text-xl font-extrabold leading-snug">{r.title}</h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper transition group-hover:bg-leaf">
                    <IcOut size={18} weight="bold" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
