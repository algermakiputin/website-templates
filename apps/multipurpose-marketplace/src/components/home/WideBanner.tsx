import Link from "next/link";
import { ArrowRight, Monitor } from "lucide-react";

export default function WideBanner() {
  return (
    <section
      aria-label="Workspace technology promotion"
      className="bg-[#191919] rounded-lg overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row items-center gap-6 px-8 py-10">
        {/* Icon illustration */}
        <div className="flex-shrink-0" aria-hidden>
          <div className="w-24 h-24 rounded-2xl bg-[#EF233C]/15 border border-[#EF233C]/20 flex items-center justify-center">
            <Monitor size={44} className="text-[#EF233C]" />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-[#EF233C] mb-2">
            Workspace upgrade
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-2">
            High-resolution displays &amp; smart peripherals
          </h2>
          <p className="text-white/60 text-sm max-w-lg">
            From QHD monitors to ergonomic keyboards — everything to make your workspace faster, sharper, and quieter.
          </p>
        </div>

        {/* CTA */}
        <div className="flex-shrink-0">
          <Link
            href="/category/electronics"
            className="inline-flex items-center gap-2 bg-[#EF233C] text-white font-bold px-6 py-3 rounded-md text-sm hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            Shop now
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
