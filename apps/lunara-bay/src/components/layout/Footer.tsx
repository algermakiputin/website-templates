import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/site";

function SocialIcon({ platform, size = 16 }: { platform: string; size?: number }) {
  if (platform === "Instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === "Facebook") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  // X (Twitter)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const usefulLinks = [
    { label: "Rooms & Suites", href: "#stays" },
    { label: "Amenities", href: "#amenities" },
    { label: "Dining", href: "#amenities" },
    { label: "Experiences", href: "#amenities" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#17212B] text-white/70" role="contentinfo">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="text-white font-bold text-xl tracking-tight block">Lunara Bay</span>
              <span className="text-[#28C978] text-xs font-medium tracking-[0.18em] uppercase">
                Resort · Mactan, Cebu
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-white/60 mb-5">
              A premium beachfront retreat nestled on Mactan Island. Two infinity pools, a private
              shore, open-air dining, and authentic Cebuano hospitality — for guests who travel
              to truly arrive.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  aria-label={`Lunara Bay on ${link.platform}`}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#28C978] hover:text-[#17212B] flex items-center justify-center transition-all duration-200"
                >
                  <SocialIcon platform={link.platform} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#28C978] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
              Get in touch
            </h3>
            <address className="not-italic space-y-3 text-sm text-white/60">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors duration-150"
              >
                <Phone size={14} className="mt-0.5 shrink-0 text-[#28C978]" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors duration-150"
              >
                <Mail size={14} className="mt-0.5 shrink-0 text-[#28C978]" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <span className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#28C978]" aria-hidden="true" />
                {siteConfig.address}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Lunara Bay Resort. All rights reserved.</p>
          <p>Mactan Island, Lapu-Lapu City, Cebu, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
