/* eslint-disable @next/next/no-img-element */
import { CheckCircle2, ArrowRight } from "lucide-react";
import { amenities } from "@/data/site";
import BookingForm from "@/components/ui/BookingForm";
import GalleryCarousel from "@/components/ui/GalleryCarousel";

export default function BookingMosaic() {
  return (
    <section
      id="stays"
      aria-label="Resort overview and room booking"
      className="booking-mosaic-section"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pb-16 pt-6 sm:pt-0">

          {/* ===== LEFT COLUMN ===== */}
          <div className="flex flex-col gap-5">
            {/* Dining photo */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="/images/dining.jpg"
                alt="Open-air dining at Reef & Garden restaurant"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Intro card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-[#17212B] font-bold text-xl mb-2">
                Welcome to Lunara Bay
              </h2>
              <p className="text-[#6b7a8a] text-sm leading-relaxed">
                Discover 2.4 hectares of landscaped tropical gardens, two cascading infinity
                pools, and a private coral-sand beach on Mactan Island&apos;s sheltered western shore.
              </p>
              <a
                href="#amenities"
                className="inline-flex items-center gap-1 text-[#28C978] font-semibold text-sm mt-3 hover:text-[#1fa862] transition-colors"
              >
                Explore suites <ArrowRight size={14} />
              </a>
            </div>

            {/* Amenities panel */}
            <div id="amenities" className="bg-[#23384D] rounded-2xl p-6 shadow-sm">
              <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#28C978]/20 flex items-center justify-center">
                  <CheckCircle2 size={12} className="text-[#28C978]" />
                </span>
                Resort Overview
              </h3>
              <ul className="space-y-2.5">
                {amenities.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5 text-sm text-white/80">
                    <CheckCircle2
                      size={14}
                      className="text-[#28C978] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ===== CENTER COLUMN — booking card ===== */}
          <div className="bg-[#23384D] rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col">
            <div className="text-center mb-6">
              <p className="text-[#28C978] text-xs font-semibold tracking-[0.14em] uppercase mb-1">
                Book direct · best rate guaranteed
              </p>
              <h2 className="text-white font-bold text-2xl">
                Plan your stay
              </h2>
              <p className="text-white/50 text-sm mt-1">
                Mactan Island, Lapu-Lapu City, Cebu
              </p>
            </div>

            <BookingForm />

            <p className="text-white/40 text-xs text-center mt-5 leading-relaxed">
              No booking fees. Cancel free up to 48 hours before arrival.
            </p>
          </div>

          {/* ===== RIGHT COLUMN ===== */}
          <div className="flex flex-col gap-5">
            {/* Suite photo */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="/images/suite.jpg"
                alt="Lunara Bay deluxe ocean-view suite"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Accommodation text */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-[#17212B] font-bold text-xl mb-2">
                99 suites &amp; villas
              </h3>
              <p className="text-[#6b7a8a] text-sm leading-relaxed">
                From garden-terrace suites to our elevated Reef Villas cantilevered over the
                channel — every room is designed to bring the outside in.
              </p>
              <a
                href="#gallery"
                className="inline-flex items-center gap-1 text-[#28C978] font-semibold text-sm mt-3 hover:text-[#1fa862] transition-colors"
              >
                View all rooms <ArrowRight size={14} />
              </a>
            </div>

            {/* Gallery preview */}
            <GalleryCarousel compact />
          </div>
        </div>
      </div>
    </section>
  );
}
