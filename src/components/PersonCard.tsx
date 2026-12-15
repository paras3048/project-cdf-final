import type { Person } from '../data';
import { IcMail } from './icons';
import { LinkedInLogo } from './BrandLogos';

/* Photo-first member card: portrait fills the card, links float on the
   photo, name and role sit on a frosted panel at the bottom. */
export default function PersonCard({ p, big = false }: { p: Person; big?: boolean }) {
  return (
    <article
      className={`group relative isolate overflow-hidden bg-sky-tint shadow-card ring-1 ring-black/[.04] transition duration-500 hover:-translate-y-1 hover:shadow-lift ${
        big ? 'aspect-[4/5] rounded-[28px] sm:rounded-4xl' : 'aspect-[3/4] rounded-3xl'
      }`}
    >
      <img
        src={p.image}
        alt={p.name}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
      />

      <div className={`absolute flex gap-1.5 ${big ? 'right-4 top-4' : 'right-2.5 top-2.5'}`}>
        <a
          href={p.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.name} on LinkedIn`}
          className={`grid place-items-center rounded-full bg-white/85 backdrop-blur transition hover:scale-110 hover:bg-white ${big ? 'h-11 w-11' : 'h-9 w-9'}`}
        >
          <LinkedInLogo size={big ? 19 : 16} />
        </a>
        <a
          href={`mailto:${p.email}`}
          aria-label={`Email ${p.name}`}
          className={`grid place-items-center rounded-full bg-white/85 text-ink backdrop-blur transition hover:bg-leaf ${big ? 'h-11 w-11' : 'h-9 w-9'}`}
        >
          <IcMail size={big ? 20 : 17} />
        </a>
      </div>

      <div
        className={`absolute bg-white/90 shadow-card backdrop-blur-md transition duration-500 group-hover:bg-white ${
          big ? 'inset-x-3 bottom-3 rounded-[20px] p-4 sm:inset-x-4 sm:bottom-4 sm:p-5' : 'inset-x-2 bottom-2 rounded-2xl p-3 sm:inset-x-2.5 sm:bottom-2.5 sm:p-3.5'
        }`}
      >
        <h3 className={`font-extrabold leading-tight text-ink ${big ? 'text-xl sm:text-2xl' : 'text-[15px] sm:text-[17px]'}`}>
          {p.name}
        </h3>
        <p className={`mt-1 font-semibold leading-snug text-leaf-deep ${big ? 'text-[14px] sm:text-[15px]' : 'text-[12px] sm:text-[13px]'}`}>
          {p.position}
        </p>
      </div>
    </article>
  );
}
