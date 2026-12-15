import { PageShell, PageHero, Reveal } from '../components/ui';
import { PODCASTS } from '../data';
import { IcPodcast, IcPlay, IcOut } from '../components/icons';
import { SpotifyLogo } from '../components/BrandLogos';

export default function Podcast() {
  const [feature, ...rest] = PODCASTS;
  return (
    <PageShell>
      <PageHero
        eyebrow="Knowledge Hub · Podcast"
        eyebrowIcon={IcPodcast}
        title="Scholar's Weekly"
        intro="Conversations, insights and stories from inspiring individuals working for change. Listen on Spotify."
      />

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <Reveal>
            <a href={feature.link} target="_blank" rel="noreferrer" className="group grid overflow-hidden rounded-5xl bg-ink text-white shadow-lift md:grid-cols-[1fr_1.1fr]">
              <div className="aspect-square overflow-hidden md:aspect-auto">
                <img src={feature.image} alt={`${feature.title} with ${feature.guest}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                <div>
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-leaf">
                    <SpotifyLogo size={18} /> First episode
                  </p>
                  <h2 className="mt-4 text-[34px] font-extrabold leading-[1.05] sm:text-[48px]">{feature.guest}</h2>
                  <p className="mt-3 text-lg text-white/70">{feature.title}</p>
                </div>
                <span className="inline-flex w-fit items-center gap-3 rounded-full bg-leaf py-2 pl-2 pr-5 font-bold text-ink transition group-hover:bg-white">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-leaf"><IcPlay size={18} weight="fill" /></span>
                  Listen now
                </span>
              </div>
            </a>
          </Reveal>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((p, n) => (
              <Reveal key={p.link} delay={n * 90}>
                <a href={p.link} target="_blank" rel="noreferrer" className="card group block overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-square overflow-hidden">
                    <img src={p.image} alt={`${p.title} with ${p.guest}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full bg-leaf text-ink shadow-card transition group-hover:scale-110">
                      <IcPlay size={20} weight="fill" />
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[13px] font-bold text-ink-mute">{p.title}</p>
                    <div className="mt-1 flex items-start justify-between gap-2">
                      <h3 className="text-lg font-extrabold leading-snug">{p.guest}</h3>
                      <IcOut size={16} weight="bold" className="mt-1.5 shrink-0 text-ink-mute group-hover:text-ink" />
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
