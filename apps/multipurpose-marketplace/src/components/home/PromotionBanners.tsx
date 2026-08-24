import Link from "next/link";
import { ArrowRight, Wifi, Coffee } from "lucide-react";

export default function PromotionBanners() {
  return (
    <section aria-label="Promotional banners" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Work from anywhere */}
      <div className="bg-[#191919] text-white rounded-lg overflow-hidden relative p-8 flex flex-col justify-between min-h-[180px]">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle at 70% 50%, #EF233C 0%, transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-[#EF233C] mb-3">
            <Wifi size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Work from anywhere</span>
          </div>
          <h3 className="text-xl font-black leading-snug mb-1">
            Your remote office,<br />
            <span className="text-[#EF233C]">fully equipped.</span>
          </h3>
          <p className="text-xs text-white/60 mb-4">
            Monitors, keyboards, stands and more.
          </p>
        </div>
        <Link
          href="/category/electronics"
          className="relative z-10 inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#EF233C] transition-colors focus:outline-none focus-visible:underline"
        >
          Shop electronics
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Everyday lifestyle */}
      <div className="bg-[#F5F5F3] rounded-lg overflow-hidden relative p-8 flex flex-col justify-between min-h-[180px] border border-[#E5E5E2]">
        <div
          className="absolute right-0 top-0 bottom-0 w-24 opacity-10"
          style={{
            background: "linear-gradient(to left, #EF233C, transparent)",
          }}
          aria-hidden
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-[#EF233C] mb-3">
            <Coffee size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Everyday essentials</span>
          </div>
          <h3 className="text-xl font-black leading-snug text-[#1A1A1A] mb-1">
            Home goods that<br />
            <span className="text-[#EF233C]">make it feel right.</span>
          </h3>
          <p className="text-xs text-[#686868] mb-4">
            Lighting, storage, kitchen and living room.
          </p>
        </div>
        <Link
          href="/category/home-living"
          className="relative z-10 inline-flex items-center gap-1.5 text-sm font-bold text-[#EF233C] hover:underline focus:outline-none focus-visible:underline"
        >
          Shop home & living
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
