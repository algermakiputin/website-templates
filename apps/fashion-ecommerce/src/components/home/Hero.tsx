import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "clamp(520px, 82vh, 800px)" }}
      aria-label="Hero — Made With Intention, new collection"
    >
      {/* Background — desktop landscape (sky-left / model-right) / mobile portrait */}
      <picture
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Mobile portrait ≤ 767 px — WebP */}
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero/hero-mobile.webp"
          type="image/webp"
        />
        {/* Mobile portrait ≤ 767 px — JPEG fallback */}
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero/hero-mobile.jpg"
          type="image/jpeg"
        />
        {/* Desktop — WebP */}
        <source srcSet="/images/hero/hero-desktop.webp" type="image/webp" />
        {/* Desktop — JPEG fallback */}
        <img
          src="/images/hero/hero-desktop.jpg"
          alt="A model in an olive trench coat walks along the ridge of a desert dune at dusk"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            /* Vertical: shows the model-walking-on-dune band, keeping sky above */
            objectPosition: "center 80%",
          }}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </picture>

      {/* Desktop overlay — left-heavy gradient so sky stays readable for text;
          fades to near-transparent on the right to preserve the model */}
      <div
        className="absolute inset-0 hidden md:block"
        aria-hidden="true"
        style={{
          background: [
            "linear-gradient(to right, rgba(14,11,7,0.60) 0%, rgba(14,11,7,0.30) 38%, rgba(14,11,7,0.06) 58%, rgba(14,11,7,0) 72%)",
            "linear-gradient(to top, rgba(14,11,7,0.26) 0%, transparent 18%)",
          ].join(", "),
        }}
      />

      {/* Mobile overlay — bottom-heavy so text sits on a dark base */}
      <div
        className="absolute inset-0 md:hidden"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(14,11,7,0.72) 0%, rgba(14,11,7,0.42) 28%, rgba(14,11,7,0.08) 55%, transparent 70%)",
        }}
      />

      {/* Content — left-aligned / vertically centered on desktop, bottom-anchored on mobile */}
      <div className="absolute inset-0 z-10 flex items-end pb-12 md:items-center md:pb-0">
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "min(620px, 90%)",
            marginLeft: "max(24px, calc((100vw - 1680px) / 2 + 80px))",
            textAlign: "left",
          }}
        >
          {/* Eyebrow */}
          <p
            className="font-semibold uppercase text-[#E43D3D] mb-5"
            style={{ fontSize: "14px", letterSpacing: "0.28em" }}
          >
            New Collection
          </p>

          {/* Headline */}
          <h1
            className="font-bold text-white text-[clamp(3rem,14vw,4rem)] md:text-[clamp(3.75rem,7vw,5rem)] lg:text-[clamp(4rem,5.2vw,6rem)]"
            style={{ lineHeight: "0.9", letterSpacing: "-0.045em" }}
          >
            Made with
            <br />
            Intention.
          </h1>

          {/* Description */}
          <p
            className="mt-7"
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.375rem)",
              lineHeight: "1.55",
              color: "rgba(255,255,255,0.87)",
              maxWidth: "420px",
            }}
          >
            Considered essentials, shaped by craft and designed for everyday
            wear.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:gap-4">
            <Link
              href="/shop?badge=new"
              className="inline-flex items-center justify-center px-8 text-[13px] font-bold tracking-[0.1em] uppercase text-white bg-[#E43D3D] hover:bg-[#CC3030] rounded-[4px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              style={{ height: "52px" }}
            >
              Shop New Arrivals
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 text-[13px] font-bold tracking-[0.1em] uppercase text-white border border-white/60 hover:bg-white/10 rounded-[4px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              style={{ height: "52px" }}
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
