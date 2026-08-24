import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { siteConfig, footerLinks } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#121212] text-white">
      {/* Main footer */}
      <div className="max-w-[1280px] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-bold tracking-[0.15em] text-white text-base mb-3"
            >
              NORTH / LOOM
            </Link>
            <p className="text-[#9E9E9E] text-sm leading-relaxed mb-5">
              {siteConfig.tagline} Everyday clothing, footwear, and accessories
              made for the Filipino climate.
            </p>
            <div className="flex gap-3">
              <Link
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-[#3C3C3C] text-[#9E9E9E] hover:text-white hover:border-white transition-colors duration-150 rounded-sm"
              >
                {/* Instagram icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </Link>
              <Link
                href={siteConfig.social.facebook}
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center border border-[#3C3C3C] text-[#9E9E9E] hover:text-white hover:border-white transition-colors duration-150 rounded-sm"
              >
                {/* Facebook icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              Information
            </h3>
            <ul className="space-y-3">
              {footerLinks.information.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9E9E9E] hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              Customer Care
            </h3>
            <ul className="space-y-3">
              {footerLinks.customerCare.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9E9E9E] hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store info */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-white mb-5">
              Store Information
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-[#9E9E9E]">
                <MapPin size={14} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
                <span>
                  G/F Karrivin Plaza, 2316 Chino Roces Ave Ext,
                  Makati, Metro Manila, Philippines
                </span>
              </li>
              <li className="flex gap-3 text-sm text-[#9E9E9E]">
                <Mail size={14} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors duration-150"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-[#9E9E9E]">
                <Phone size={14} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
                <span>+63 917 123 4567</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-[1280px] mx-auto px-4 h-12 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#555]">
          <p>© {year} NORTH / LOOM. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#9E9E9E] transition-colors duration-150">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#9E9E9E] transition-colors duration-150">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
