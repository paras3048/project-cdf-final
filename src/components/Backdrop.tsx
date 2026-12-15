/*
 * The CDF MAC background, kept from the original site:
 * off-white paper, flowing contour lines, and the tilted blue and
 * green brand shapes. Every page sits on this.
 */

type Variant = 'hero' | 'page' | 'section' | 'footer';

const LINES_TOP = [
  'M-100 120 C100 20 230 40 350 170 C470 300 570 290 700 170 C830 50 970 40 1100 160 C1230 280 1370 260 1540 130',
  'M-120 160 C80 60 210 80 330 210 C450 340 550 330 680 210 C810 90 950 80 1080 200 C1210 320 1350 300 1520 170',
  'M-130 205 C70 105 200 125 320 255 C440 385 540 375 670 255 C800 135 940 125 1070 245 C1200 365 1340 345 1510 215',
  'M-140 250 C60 150 190 170 310 300 C430 430 530 420 660 300 C790 180 930 170 1060 290 C1190 410 1330 390 1500 260',
];
const LINES_BOTTOM = [
  'M-120 590 C80 490 220 510 340 630 C460 750 580 740 700 620 C820 500 960 490 1080 610 C1200 730 1340 710 1540 580',
  'M-100 635 C100 535 240 555 360 675 C480 795 600 785 720 665 C840 545 980 535 1100 655 C1220 775 1360 755 1560 625',
  'M-80 680 C120 580 260 600 380 720 C500 840 620 830 740 710 C860 590 1000 580 1120 700 C1240 820 1380 800 1580 670',
];

export function Contours({
  stroke = '#d8c7ef',
  opacity = 0.6,
  className = '',
}: { stroke?: string; opacity?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
    >
      <g fill="none" stroke={stroke} strokeWidth="2" vectorEffect="non-scaling-stroke">
        {[...LINES_TOP, ...LINES_BOTTOM].map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}

export default function Backdrop({
  variant = 'page',
  solid = true,
}: { variant?: Variant; solid?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {variant === 'footer' ? (
        <>
          <Contours stroke="#b8d4e4" opacity={0.45} />
          <div className="absolute -bottom-40 -left-48 h-[320px] w-[450px] rotate-[-8deg] rounded-[10%_40%_5%_35%] bg-leaf/15 sm:h-[420px] sm:w-[650px]" />
          <div className="absolute -right-40 -top-32 h-[260px] w-[420px] rotate-[10deg] rounded-[40%_5%_35%_10%] bg-sky/10" />
        </>
      ) : (
        <>
          <Contours />
          <div
            className={`absolute rotate-[12deg] rounded-[35%_5%_30%_10%] bg-sky ${
              solid ? '' : 'opacity-[.14]'
            } ${
              variant === 'hero'
                ? '-right-24 -top-24 h-[300px] w-[430px] md:-right-16 md:h-[420px] md:w-[620px]'
                : variant === 'section'
                  ? '-right-24 -top-24 h-[190px] w-[280px] sm:-right-28 sm:-top-28 sm:h-[260px] sm:w-[380px] lg:h-[360px] lg:w-[540px]'
                  : '-right-32 -top-40 h-[280px] w-[420px] md:h-[400px] md:w-[600px]'
            }`}
          />
          <div
            className={`absolute rotate-[-8deg] rounded-[10%_35%_5%_30%] bg-leaf ${
              solid ? '' : 'opacity-[.16]'
            } ${
              variant === 'page'
                ? '-bottom-24 -left-32 h-[300px] w-[460px] md:-bottom-32 md:h-[420px] md:w-[680px]'
                : '-bottom-44 -left-24 h-[300px] w-[480px] md:-left-10 md:h-[390px] md:w-[650px]'
            }`}
          />
        </>
      )}
    </div>
  );
}
