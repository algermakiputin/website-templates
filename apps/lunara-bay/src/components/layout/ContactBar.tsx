import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/site";

function SocialIcon({ platform, size = 14 }: { platform: string; size?: number }) {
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

export default function ContactBar() {
  return (
    <div className="bg-[#F3F6F5] border-b border-[#dde3e0] text-[#6b7a8a] text-xs">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex items-center justify-between h-9">
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 hover:text-[#23384D] transition-colors duration-150"
            aria-label={`Call ${siteConfig.phone}`}
          >
            <Phone size={12} aria-hidden="true" />
            <span className="hidden sm:inline">{siteConfig.phone}</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-1.5 hover:text-[#23384D] transition-colors duration-150"
          >
            <Mail size={12} aria-hidden="true" />
            <span className="hidden md:inline">{siteConfig.email}</span>
          </a>
          <span className="hidden lg:flex items-center gap-1.5">
            <MapPin size={12} aria-hidden="true" />
            Mactan Island, Cebu
          </span>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              aria-label={`Lunara Bay on ${link.platform}`}
              className="hover:text-[#23384D] transition-colors duration-150"
            >
              <SocialIcon platform={link.platform} size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
