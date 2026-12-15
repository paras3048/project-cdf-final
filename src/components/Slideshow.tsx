import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SLIDES } from '../data';
import { IcArrow } from './icons';

/* Full-bleed hero: crossfading photos with a slow zoom and progress pills. */
export default function Slideshow() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setI((p) => (p + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink">
      {SLIDES.map((s, n) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${n === i ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={s.image}
            alt={n === 0 ? 'Speaker addressing teachers at a CDF MAC Changemaker Labs training camp' : ''}
            loading={n === 0 ? 'eager' : 'lazy'}
            className={`h-full w-full object-cover ${n === i ? 'animate-kenburns' : ''}`}
          />
        </div>
      ))}
      {/* flat scrims, no gradients */}
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-y-0 left-0 w-full bg-ink/25 md:w-[62%]" />

      <div className="wrap relative flex h-full flex-col justify-end pb-12 sm:pb-20">
        <div className="max-w-3xl text-white">
          <h1 className="sr-only">Connecting Dreams Foundation MAC Chapter, Maharaja Agrasen College: a student-run incubator for social impact</h1>
          <div aria-hidden className="relative min-h-[2.1em] text-[40px] font-extrabold leading-[1.04] sm:text-[60px] lg:text-[80px]">
            {SLIDES.map((s, n) => (
              <p
                key={s.title}
                className={`absolute inset-x-0 bottom-0 transition duration-700 ${
                  n === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
                }`}
              >
                {s.title}
              </p>
            ))}
          </div>
          <p className="mt-5 text-lg text-white/85 sm:text-xl">{SLIDES[i].description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about-cdf" className="btn bg-white text-ink hover:bg-white/85">
              Discover our work <IcArrow size={16} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex gap-2.5" role="tablist" aria-label="Hero slides">
          {SLIDES.map((s, n) => (
            <button
              key={s.image}
              role="tab"
              aria-selected={n === i}
              aria-label={`Show slide ${n + 1}`}
              onClick={() => setI(n)}
              className={`h-2.5 rounded-full transition-all duration-500 ${n === i ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
