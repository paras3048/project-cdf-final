import { useEffect, useRef, type ReactNode, type ElementType } from 'react';
import { IconContext } from '@phosphor-icons/react';
import Backdrop from './Backdrop';

/* Fades children up as they enter the viewport. */
export function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
}: { children: ReactNode; delay?: number; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function IconProvider({ children }: { children: ReactNode }) {
  return (
    <IconContext.Provider value={{ weight: 'duotone', size: 20 }}>{children}</IconContext.Provider>
  );
}

/* Rounded icon tile used across cards. */
export function IconTile({
  icon: Icon,
  tone = 'leaf',
  size = 'md',
}: {
  icon: ElementType;
  tone?: 'leaf' | 'sky' | 'ink' | 'sun';
  size?: 'sm' | 'md' | 'lg';
}) {
  const tones = {
    leaf: 'bg-leaf-tint text-leaf-deep',
    sky: 'bg-sky-tint text-sky-deep',
    ink: 'bg-ink text-leaf',
    sun: 'bg-[#fdf1d3] text-[#a87300]',
  };
  const sizes = { sm: 'h-9 w-9 rounded-xl', md: 'h-12 w-12 rounded-2xl', lg: 'h-14 w-14 rounded-2xl' };
  const px = { sm: 18, md: 24, lg: 28 };
  return (
    <span className={`inline-grid shrink-0 place-items-center ${tones[tone]} ${sizes[size]}`}>
      <Icon size={px[size]} />
    </span>
  );
}

/* Inner-page wrapper: the preserved background spans the whole page,
   blue shape top right, green shape bottom left, contour lines throughout. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden">
      <Backdrop variant="page" />
      {children}
    </div>
  );
}

/* Top-of-page hero used by every inner page, on the preserved background. */
export function PageHero({
  eyebrow,
  eyebrowIcon: EIcon,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  eyebrowIcon?: ElementType;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">
            {EIcon && <EIcon size={16} weight="fill" />}
            {eyebrow}
          </span>
          <h1 className="h-display mt-6">{title}</h1>
          {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = 'left',
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`text-sm font-bold ${dark ? 'text-leaf' : 'text-leaf-deep'}`}>{eyebrow}</p>
      )}
      <h2 className={`h-section mt-3 ${dark ? 'text-white' : ''}`}>{title}</h2>
      {intro && (
        <p className={`mt-5 text-[17px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-soft'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
