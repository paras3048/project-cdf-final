import type { Person } from '../data';
import { LinkedInLogo, GmailLogo } from './BrandLogos';

/* Editorial member card: clean rounded portrait, name and role on the
   page below it, LinkedIn and Gmail links to the right. No frame. */
export default function PersonCard({ p, big = false }: { p: Person; big?: boolean }) {
  const link = `grid shrink-0 place-items-center rounded-full bg-[#eef0ec] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card ${
    big ? 'h-10 w-10' : 'h-9 w-9'
  }`;
  return (
    <article className="group">
      <div
        className={`aspect-[4/5] overflow-hidden bg-sky-tint shadow-card transition duration-500 group-hover:shadow-lift ${
          big ? 'rounded-[26px]' : 'rounded-[20px]'
        }`}
      >
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>

      <div
        className={`flex justify-between gap-3 px-1 ${
          big ? 'items-end pt-4' : 'flex-col pt-3 sm:pt-3.5'
        }`}
      >
        <div className="min-w-0">
          <h3 className={`font-extrabold leading-tight text-ink ${big ? 'text-xl sm:text-[22px]' : 'text-[15px] sm:text-[17px]'}`}>
            {p.name}
          </h3>
          <p className={`mt-1 font-semibold leading-snug text-gray-500 ${big ? 'text-[14px] sm:text-[15px]' : 'text-[12.5px] sm:text-[13.5px]'}`}>
            {p.position}
          </p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`} className={link}>
            <LinkedInLogo size={big ? 18 : 16} />
          </a>
          <a href={`mailto:${p.email}`} aria-label={`Email ${p.name}`} className={link}>
            <GmailLogo size={big ? 18 : 16} />
          </a>
        </div>
      </div>
    </article>
  );
}
