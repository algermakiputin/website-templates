import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { categories } from "@/data/categories";
import { site } from "@/data/site";

function SocialIcon({ platform }: { platform: "facebook" | "instagram" | "twitter" | "youtube" }) {
  const paths: Record<string, string> = {
    facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    instagram: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z",
    twitter: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
    youtube: "M22.54 6.42A2.78 2.78 0 0 0 20.58 4.4C18.88 4 12 4 12 4s-6.88 0-8.58.46a2.78 2.78 0 0 0-1.95 2 29 29 0 0 0-.47 5.25 29 29 0 0 0 .47 5.25A2.78 2.78 0 0 0 3.42 19c1.7.46 8.58.46 8.58.46s6.88 0 8.58-.46a2.78 2.78 0 0 0 1.95-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.45-5.33zM9.75 15.02V8.98l5.75 3.02-5.75 3.02z",
  };
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[platform]} />
    </svg>
  );
}

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#191919] text-white mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] rounded">
              <span className="text-2xl font-black">
                <span className="text-[#EF233C]">MAR</span>TIVA
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              {site.description}
            </p>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-[#EF233C]" />
                {site.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0 text-[#EF233C]" />
                {site.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0 text-[#EF233C]" />
                {site.email}
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              {[
                { href: site.social.facebook, label: "Facebook", platform: "facebook" as const },
                { href: site.social.instagram, label: "Instagram", platform: "instagram" as const },
                { href: site.social.twitter, label: "Twitter / X", platform: "twitter" as const },
                { href: site.social.youtube, label: "YouTube", platform: "youtube" as const },
              ].map(({ href, label, platform }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#EF233C] hover:border-[#EF233C] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
                >
                  <SocialIcon platform={platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#EF233C] mb-4">
              Departments
            </h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors focus:outline-none focus-visible:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="text-sm text-white/60 hover:text-white transition-colors focus:outline-none focus-visible:underline"
                >
                  All products
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#EF233C] mb-4">
              Information
            </h3>
            <ul className="space-y-2">
              {[
                ["About MARTIVA", "#"],
                ["Delivery & Shipping", "#"],
                ["Returns & Refunds", "#"],
                ["Privacy Policy", "#"],
                ["Terms & Conditions", "#"],
                ["Careers", "#"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-white transition-colors focus:outline-none focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support + Hours */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#EF233C] mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2 mb-6">
              {[
                ["Help Center", "#"],
                ["Track My Order", "#"],
                ["Returns Portal", "#"],
                ["Product Recalls", "#"],
                ["Accessibility", "#"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-white transition-colors focus:outline-none focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#EF233C] mb-3">
              Support hours
            </h3>
            <ul className="space-y-1 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Clock size={13} className="text-[#EF233C]" />
                {site.hours.weekdays}
              </li>
              <li className="flex items-center gap-2">
                <Clock size={13} className="text-[#EF233C]" />
                {site.hours.weekends}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {currentYear} MARTIVA Marketplace. All rights reserved.
          </p>
          <p className="text-xs text-white/40 text-center">
            Payment processing via future commerce integration (Shopify, WooCommerce, or similar). This template does not collect or process payments.
          </p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Sitemap"].map((label) => (
              <Link
                key={label}
                href="#"
                className="text-xs text-white/40 hover:text-white/80 transition-colors focus:outline-none focus-visible:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
