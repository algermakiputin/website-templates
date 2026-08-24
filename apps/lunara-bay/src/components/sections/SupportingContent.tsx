/* eslint-disable @next/next/no-img-element */
import { Quote, Phone, Mail, MapPin, Clock } from "lucide-react";
import { testimonials, experiences, siteConfig, operatingHours } from "@/data/site";

export default function SupportingContent() {
  return (
    <section
      aria-label="Guest experiences, resort stories, and contact"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* ===== Testimonials ===== */}
          <div>
            <h2 className="text-[#23384D] font-bold text-xl mb-6">What our guests say</h2>
            <div className="space-y-5">
              {testimonials.map((t) => (
                <article key={t.name} className="bg-[#F3F6F5] rounded-2xl p-5">
                  <Quote size={20} className="text-[#28C978] mb-3" aria-hidden="true" />
                  <blockquote className="text-[#17212B] text-sm leading-relaxed italic mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-9 h-9 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-[#17212B] font-semibold text-sm">{t.name}</p>
                      <p className="text-[#6b7a8a] text-xs">{t.location}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* ===== Local experiences ===== */}
          <div>
            <h2 className="text-[#23384D] font-bold text-xl mb-6">Cebu experiences</h2>
            <div className="space-y-5">
              {experiences.map((exp) => (
                <article key={exp.title} className="border-l-2 border-[#28C978] pl-4">
                  <p className="text-[#28C978] text-xs font-semibold tracking-widest uppercase mb-1">
                    {exp.category}
                  </p>
                  <h3 className="text-[#17212B] font-bold text-sm mb-1.5">{exp.title}</h3>
                  <p className="text-[#6b7a8a] text-sm leading-relaxed">{exp.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* ===== Contact & hours ===== */}
          <div>
            <h2 className="text-[#23384D] font-bold text-xl mb-6">Get in touch</h2>

            <address className="not-italic space-y-3 mb-6">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-3 text-sm text-[#17212B] hover:text-[#28C978] transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#23384D]/8 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-[#23384D]" aria-hidden="true" />
                </span>
                <span className="mt-1">{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 text-sm text-[#17212B] hover:text-[#28C978] transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#23384D]/8 flex items-center justify-center shrink-0">
                  <Mail size={14} className="text-[#23384D]" aria-hidden="true" />
                </span>
                <span className="mt-1">{siteConfig.email}</span>
              </a>
              <span className="flex items-start gap-3 text-sm text-[#17212B]">
                <span className="w-8 h-8 rounded-lg bg-[#23384D]/8 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-[#23384D]" aria-hidden="true" />
                </span>
                <span className="mt-1">{siteConfig.address}</span>
              </span>
            </address>

            <div className="bg-[#F3F6F5] rounded-2xl p-5">
              <h3 className="font-semibold text-[#17212B] text-sm mb-3 flex items-center gap-2">
                <Clock size={14} className="text-[#28C978]" aria-hidden="true" />
                Hours &amp; Schedules
              </h3>
              <dl className="space-y-2">
                {operatingHours.map((h) => (
                  <div key={h.label} className="flex justify-between text-sm">
                    <dt className="text-[#6b7a8a]">{h.label}</dt>
                    <dd className="text-[#17212B] font-medium">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
