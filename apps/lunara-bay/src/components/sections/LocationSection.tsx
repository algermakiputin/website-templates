import { MapPin, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function LocationSection() {
  return (
    <section id="location" aria-label="Resort location" className="bg-white py-16 sm:py-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-[#28C978] text-xs font-semibold tracking-[0.14em] uppercase mb-2">
            Getting here
          </p>
          <h2 className="text-[#23384D] font-bold text-3xl sm:text-4xl">
            Find us on Mactan Island
          </h2>
          <p className="text-[#6b7a8a] text-sm mt-2 max-w-md">
            Lunara Bay Resort is a 10-minute drive from Mactan-Cebu International Airport,
            accessible by resort transfer or taxi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {/* Map */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-[#dde3e0] shadow-sm" style={{ height: '380px' }}>
            <iframe
              src={siteConfig.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="Lunara Bay Resort location on Mactan Island, Cebu"
              aria-label="Interactive map showing Lunara Bay Resort on Mactan Island"
            />
          </div>

          {/* Address card */}
          <div className="lg:col-span-2 bg-[#F3F6F5] rounded-2xl p-6 h-full flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-[#17212B] font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-[#28C978]" aria-hidden="true" />
                Lunara Bay Resort
              </h3>
              <p className="text-[#6b7a8a] text-sm leading-relaxed mb-6">
                {siteConfig.address}
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28C978] mt-2 shrink-0" />
                  <p className="text-[#17212B]">
                    <strong>From the airport:</strong> 10 min drive. Resort transfer available — book in advance.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28C978] mt-2 shrink-0" />
                  <p className="text-[#17212B]">
                    <strong>From Cebu City:</strong> 30–40 min via Marcelo Fernan Bridge.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28C978] mt-2 shrink-0" />
                  <p className="text-[#17212B]">
                    <strong>By sea:</strong> Private speedboat from Cebu City pier available on request.
                  </p>
                </div>
              </div>
            </div>
            <a
              href={siteConfig.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#23384D] hover:bg-[#2d4a65] text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors duration-200"
            >
              Open in maps
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
