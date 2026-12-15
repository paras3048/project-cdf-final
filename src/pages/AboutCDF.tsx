import { Link } from 'react-router-dom';
import { PageShell, PageHero, Reveal, SectionHead, IconTile } from '../components/ui';
import { SDG_LOGO } from '../data';
import { IcOrg, IcEmpathy, IcIdea, IcCollab, IcTarget, IcGlobe, IcArrow } from '../components/icons';

const VALUES = [
  { title: 'Empathy', text: 'Understanding and addressing the needs of underserved communities.', icon: IcEmpathy, tone: 'leaf' as const },
  { title: 'Innovation', text: 'Encouraging creative and sustainable solutions for real-world problems.', icon: IcIdea, tone: 'sky' as const },
  { title: 'Collaboration', text: 'Building partnerships to amplify social impact.', icon: IcCollab, tone: 'sun' as const },
];

export default function AboutCDF() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About · Connecting Dreams Foundation"
        eyebrowIcon={IcOrg}
        title="Connecting people, ideas and opportunities."
        intro="A not-for-profit creating sustainable solutions for real-world challenges, with young changemakers at the centre."
      />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="card p-8 sm:p-12">
            <p className="text-sm font-bold text-leaf-deep">Who we are</p>
            <h2 className="mt-3 text-[28px] font-extrabold leading-tight sm:text-[34px]">Turning challenges into opportunities.</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              <p>
                Connecting Dreams Foundation (CDF) is a globally recognized, not-for-profit organization dedicated to
                transforming challenges into opportunities and creating sustainable solutions to real-world problems.
                Inspired by the United Nations' Sustainable Development Goals (SDGs), CDF empowers young changemakers
                to design and implement impactful projects that drive social and economic change.
              </p>
              <p>
                Founded with the vision of connecting communities to opportunities, CDF operates through a robust
                network of students, institutions and organizations. It fosters innovation, collaboration and empathy,
                enabling individuals to create scalable solutions to pressing global issues such as poverty,
                education, gender inequality and environmental sustainability.
              </p>
              <p>
                With chapters across educational institutions and a diverse array of projects, CDF serves as a
                catalyst for change, bridging gaps between resources and needs while cultivating a new generation of
                socially responsible leaders.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5">
            <Reveal delay={120} className="overflow-hidden rounded-4xl shadow-card">
              <img src="/images/about/1.jpg" alt="Children in a classroom raising their hands" className="h-full min-h-[260px] w-full object-cover" />
            </Reveal>
            <Reveal delay={200} className="grid grid-cols-2 gap-5">
              <div className="rounded-4xl bg-ink p-6 text-white">
                <IcTarget size={28} className="text-leaf" />
                <p className="mt-4 text-lg font-extrabold leading-snug">Mission</p>
                <p className="mt-1 text-[14px] text-white/70">Connect communities to opportunities.</p>
              </div>
              <div className="flex flex-col justify-between rounded-4xl bg-white p-6 shadow-card">
                <img src={SDG_LOGO} alt="UN SDGs" className="h-12 w-12 object-contain" />
                <p className="mt-4 text-[14px] font-semibold leading-snug">Guided by the UN Sustainable Development Goals</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-28">
        <div className="wrap">
          <SectionHead dark eyebrow="What drives us" title="Our core values." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, n) => (
              <Reveal key={v.title} delay={n * 120} className="rounded-4xl bg-white/[.06] p-8 ring-1 ring-white/10 transition duration-500 hover:bg-white/[.1]">
                <IconTile icon={v.icon} tone={v.tone} size="lg" />
                <h3 className="mt-6 text-2xl font-extrabold text-white">{v.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-white/70">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24 sm:py-32">
        <div className="wrap">
          <Reveal className="mx-auto max-w-3xl rounded-5xl bg-white/90 p-10 text-center shadow-lift backdrop-blur sm:p-14">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-leaf text-ink"><IcGlobe size={28} /></span>
            <p className="mt-6 text-sm font-bold text-leaf-deep">Creating impact</p>
            <h2 className="h-section mt-3">Turning dreams into action.</h2>
            <p className="lead mx-auto mt-5 max-w-xl">
              Together, we empower young changemakers to transform ideas into meaningful action and create lasting
              social impact.
            </p>
            <Link to="/about-us" className="btn-ink mt-8">Meet our chapter <IcArrow size={16} weight="bold" /></Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
