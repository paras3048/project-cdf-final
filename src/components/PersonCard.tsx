import type { Person } from '../data';
import { IcLinkedin, IcMail } from './icons';

export default function PersonCard({ p, big = false }: { p: Person; big?: boolean }) {
  return (
    <article className="group relative overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-black/[.04] transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <div className={`overflow-hidden bg-sky-tint ${big ? 'aspect-[4/3] sm:aspect-[4/5]' : 'aspect-square'}`}>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className={`flex justify-between gap-3 ${big ? 'items-end p-5' : 'flex-col p-4 sm:flex-row sm:items-end sm:p-5'}`}>
        <div>
          <h3 className={`font-extrabold leading-tight ${big ? 'text-xl sm:text-2xl' : 'text-[16px] sm:text-lg'}`}>{p.name}</h3>
          <p className="mt-1 text-[13px] font-semibold text-leaf-deep sm:text-[14px]">{p.position}</p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`} className="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink transition hover:bg-sky hover:text-white">
            <IcLinkedin size={18} />
          </a>
          <a href={`mailto:${p.email}`} aria-label={`Email ${p.name}`} className="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink transition hover:bg-leaf">
            <IcMail size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
