import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative bg-[#191919] overflow-hidden rounded-none"
      aria-labelledby="hero-headline"
    >
      <div className="flex flex-col sm:flex-row min-h-[340px] sm:min-h-[380px]">
        {/* Content */}
        <div className="flex-1 flex flex-col justify-center px-8 py-10 sm:py-12 z-10 relative">
          <div className="inline-flex items-center gap-2 bg-[#EF233C]/15 text-[#EF233C] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full w-fit mb-5">
            <Tag size={12} />
            The smart-home edit
          </div>
          <h1
            id="hero-headline"
            className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4 max-w-sm"
          >
            Better everyday tech,{" "}
            <span className="text-[#EF233C]">without the premium markup.</span>
          </h1>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-7 max-w-xs">
            Monitors, peripherals, lamps, and workspace gear — hand-picked and
            priced for real Filipino households.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/category/electronics"
              className="inline-flex items-center gap-2 bg-[#EF233C] text-white font-bold px-5 py-3 rounded-md text-sm hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Shop the collection
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-5 py-3 rounded-md text-sm hover:bg-white/20 transition-colors border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              View today&apos;s deals
            </Link>
          </div>
        </div>

        {/* Decorative right panel */}
        <div className="relative w-full sm:w-80 lg:w-96 flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#2a2a2a] to-[#111111] min-h-[220px]">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
            aria-hidden
          />
          {/* Abstract product silhouettes via SVG */}
          <div className="absolute inset-0 flex items-center justify-center p-8" aria-hidden>
            <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[260px]">
              {/* Monitor */}
              <rect x="60" y="40" width="200" height="140" rx="8" fill="#EF233C" fillOpacity=".15" stroke="#EF233C" strokeWidth="1.5"/>
              <rect x="70" y="50" width="180" height="120" rx="4" fill="#EF233C" fillOpacity=".08"/>
              <rect x="140" y="185" width="40" height="24" rx="2" fill="#EF233C" fillOpacity=".2"/>
              <rect x="110" y="210" width="100" height="6" rx="3" fill="#EF233C" fillOpacity=".3"/>
              {/* Headphones */}
              <path d="M228 110 Q270 110 270 150 Q270 175 255 175" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".4"/>
              <path d="M92 110 Q50 110 50 150 Q50 175 65 175" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".4"/>
              <rect x="244" y="163" width="22" height="36" rx="8" fill="#EF233C" fillOpacity=".4"/>
              <rect x="54" y="163" width="22" height="36" rx="8" fill="#EF233C" fillOpacity=".4"/>
              {/* Wireless mouse */}
              <ellipse cx="160" cy="240" rx="28" ry="18" fill="#EF233C" fillOpacity=".25" stroke="#EF233C" strokeWidth="1"/>
              <line x1="160" y1="225" x2="160" y2="235" stroke="#EF233C" strokeWidth="1.5" strokeLinecap="round" opacity=".6"/>
              {/* Glow */}
              <circle cx="160" cy="140" r="80" fill="#EF233C" fillOpacity=".04"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Benefits strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/10">
        {[
          { label: "Free Shipping", desc: "Orders over ₱2,500" },
          { label: "30-Day Returns", desc: "No questions asked" },
          { label: "PH Support", desc: "Mon–Fri, 8am–8pm" },
        ].map((b) => (
          <div
            key={b.label}
            className="flex items-center gap-3 px-6 py-4 border-b sm:border-b-0 sm:border-r border-white/10 last:border-0"
          >
            <div className="w-2 h-2 bg-[#EF233C] rounded-full flex-shrink-0" aria-hidden />
            <div>
              <p className="text-xs font-bold text-white">{b.label}</p>
              <p className="text-xs text-white/50">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
