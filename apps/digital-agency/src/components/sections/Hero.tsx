import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { HERO } from "@/data/site-content";

/**
 * Three separate SVGs render at their respective breakpoints so each can
 * have its own width, natural aspect-ratio-derived height, and stroke weight
 * without any global transform scale shrinking the composition.
 *
 * Stroke weight: no vectorEffect="non-scaling-stroke" — the stroke naturally
 * scales with the SVG, approximating 3 px mobile / 4 px tablet / 4.5 px desktop.
 */
function HeroV() {
  const path = "M 6 0 L 360 274 L 714 0";
  const shared = {
    viewBox: "0 0 720 280",
    role: "presentation" as const,
    overflow: "visible" as const,
    fill: "none",
  };

  return (
    <div
      aria-hidden="true"
      className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none select-none"
      style={{ zIndex: 5 }}
    >
      {/* Mobile: 320–767 px — frames the wordmark without spanning the full viewport */}
      <svg
        {...shared}
        className="block md:hidden"
        style={{ width: "min(72vw, 340px)" }}
      >
        <path d={path} stroke="#F5921E" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>

      {/* Tablet: 768–1279 px */}
      <svg
        {...shared}
        className="hidden md:block xl:hidden"
        style={{ width: "min(46vw, 500px)" }}
      >
        <path d={path} stroke="#F5921E" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>

      {/* Desktop: 1280 px+ — retain current proportions */}
      <svg
        {...shared}
        className="hidden xl:block"
        style={{ width: "min(80vw, 520px)" }}
      >
        <path d={path} stroke="#F5921E" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative hero-min-h flex flex-col items-center text-white overflow-hidden"
      aria-label="Hero — Northstar Digital"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <PlaceholderImage
          src={HERO.backgroundImage}
          alt={HERO.backgroundAlt}
          fill
          objectFit="cover"
          priority
          placeholderLabel="Hero background photo"
          className="hero-bg-img"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/85 via-[#0d0d0d]/70 to-[#0d0d0d]/80" />
      </div>

      {/* Orange V — above overlay, below nav (z-50) and content (z-10) */}
      <HeroV />

      {/* Content — hero-content-pad supplies responsive paddingTop that
          tracks the V tip so the headline is always ~56-64 px below it   */}
      <div className="relative z-10 w-full hero-content-pad text-center flex flex-col items-center pb-16 md:pb-24">
        <h1
          className="hero-title font-[family-name:var(--font-oswald)] font-bold uppercase mb-6 mx-auto"
        >
          <span className="block text-white">{HERO.headlineLine1}</span>
          <span className="block text-white mt-1">{HERO.headlineLine2}</span>
        </h1>

        <p className="hero-description font-[family-name:var(--font-lato)] mb-8 md:mb-10">
          {HERO.description}
        </p>

        <Button
          label={HERO.ctaLabel}
          href={HERO.ctaHref}
          variant="orange"
          className="hero-cta"
        />
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/5 to-transparent pointer-events-none" />
    </section>
  );
}
