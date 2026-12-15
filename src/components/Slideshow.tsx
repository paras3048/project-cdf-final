import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SLIDES } from '../data';
import { IcArrow, IcGlobe } from './icons';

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
            alt=""
            className={`h-full w-full object-cover ${n === i ? 'animate-kenburns' : ''}`}
          />
        </div>
      ))}
      {/* flat scrims, no gradients */}
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-y-0 left-0 w-full bg-ink/25 md:w-[62%]" />

      <div className="wrap relative flex h-full flex-col justify-end pb-14 sm:pb-20">
        <div className="max-w-3xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold ring-1 ring-white/25 backdrop-blur">
            <IcGlobe size={16} weight="fill" className="text-leaf" />
            Connecting Dreams Foundation · MAC Chapter
          </span>
          <div className="relative mt-6 min-h-[2.3em] text-[44px] font-extrabold leading-[1.02] sm:text-[64px] lg:text-[80px]">
            {SLIDES.map((s, n) => (
              <h1
                key={s.title}
                aria-hidden={n !== i}
                className={`absolute inset-x-0 bottom-0 transition duration-700 ${
                  n === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
                }`}
              >
                {s.title}
              </h1>
            ))}
          </div>
          <p className="mt-5 text-lg text-white/85 sm:text-xl">{SLIDES[i].description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about-cdf" className="btn-leaf hover:!bg-white hover:!text-ink">
              Discover our work <IcArrow size={16} weight="bold" />
            </Link>
            <Link to="/contact" className="btn bg-white/10 text-white ring-1 ring-white/30 backdrop-blur hover:bg-white hover:text-ink">
              Partner with us
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-4">
          {SLIDES.map((s, n) => (
            <button
              key={s.image}
              onClick={() => setI(n)}
              aria-label={`Show slide ${n + 1}: ${s.title}`}
              className="group flex-1 max-w-[180px] text-left"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-white/25">
                <span
                  key={n === i ? `on-${i}` : 'off'}
                  className={`block h-full origin-left rounded-full bg-leaf ${n === i ? 'animate-fill' : n < i ? '' : 'scale-x-0'}`}
                />
              </span>
              <span className={`mt-2 hidden text-[13px] font-semibold transition sm:block ${n === i ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>
                0{n + 1} {s.description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
