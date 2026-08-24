/* eslint-disable @next/next/no-img-element */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[82vh] flex items-center overflow-hidden"
      aria-label="Welcome to Lunara Bay Resort"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6 w-full py-20">
        <div className="hero-grid">

          {/* ── Left: headline and CTAs ── */}
          <div>
            <p className="text-[#28C978] font-semibold text-sm tracking-[0.16em] uppercase mb-5">
              Mactan Island · Cebu, Philippines
            </p>

            <h1 className="hero-title text-white font-bold mb-7">
              Make room for a{" "}
              <br className="hero-break" />
              <span className="text-[#28C978]">slower</span> kind of summer.
            </h1>

            <p className="text-white/80 text-lg leading-[1.55] mb-8 max-w-[620px]">
              A private beachfront retreat with 99 suites, two infinity pools,
              and the sea just steps away.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href="#stays"
                className="inline-flex items-center justify-center bg-[#28C978] hover:bg-[#1fa862] text-[#17212B] font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors duration-200"
              >
                Check availability
              </a>
              <a
                href="#amenities"
                className="inline-flex items-center justify-center border border-white/40 hover:border-white text-white font-medium px-7 py-3.5 rounded-xl text-sm transition-all duration-200 hover:bg-white/10"
              >
                Explore the resort
              </a>
            </div>

            {/* Compact facts — mobile only (<640 px) */}
            <p className="sm:hidden text-white/50 text-sm mt-5">
              99 suites · 2 infinity pools · Private beach
            </p>
          </div>

          {/* ── Right: "At a glance" panel ── */}
          <aside className="hidden sm:block" aria-label="Resort at a glance">

            {/* Full card — 900 px and up */}
            <div
              className="hidden min-[900px]:block rounded-[14px] p-7"
              style={{
                background: "rgba(20, 47, 66, 0.78)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
              }}
            >
              <p className="text-[#28C978] text-xs font-semibold tracking-[0.18em] uppercase mb-5">
                At a glance
              </p>

              <dl>
                <div className="py-4 border-b border-white/[0.12]">
                  <dt className="fact-number">99</dt>
                  <dd className="fact-label mt-1.5">Suites and private villas</dd>
                </div>
                <div className="py-4 border-b border-white/[0.12]">
                  <dt className="fact-number">02</dt>
                  <dd className="fact-label mt-1.5">Cascading infinity pools</dd>
                </div>
                <div className="py-4">
                  <dt className="fact-number">01</dt>
                  <dd className="fact-label mt-1.5">Private coral-sand beach</dd>
                </div>
              </dl>

              <a
                href="#amenities"
                className="inline-flex items-center gap-1.5 text-white/55 hover:text-white text-sm mt-4 transition-colors duration-150"
              >
                Explore amenities
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Compact horizontal row — 640–899 px */}
            <div
              className="flex min-[900px]:hidden items-center justify-around gap-3 rounded-2xl px-5 py-4"
              style={{
                background: "rgba(20, 47, 66, 0.55)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
              }}
            >
              <div className="text-center">
                <p className="text-white font-semibold text-2xl leading-none">99</p>
                <p className="text-white/[0.65] text-xs mt-1.5">Suites</p>
              </div>
              <div className="w-px h-8 bg-white/20 shrink-0" aria-hidden="true" />
              <div className="text-center">
                <p className="text-white font-semibold text-2xl leading-none">2</p>
                <p className="text-white/[0.65] text-xs mt-1.5">Infinity pools</p>
              </div>
              <div className="w-px h-8 bg-white/20 shrink-0" aria-hidden="true" />
              <div className="text-center">
                <p className="text-white font-semibold text-2xl leading-none">1</p>
                <p className="text-white/[0.65] text-xs mt-1.5">Private beach</p>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}
