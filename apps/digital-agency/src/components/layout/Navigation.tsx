"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube, FaDribbble } from "react-icons/fa6";
import { Palette, Globe, Menu, X } from "lucide-react";
import { SITE, NAV_LINKS_LEFT, NAV_LINKS_RIGHT, SOCIAL_LINKS } from "@/data/site-content";

const ICON_MAP: Record<string, React.ElementType> = {
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  Linkedin: FaLinkedinIn,
  Twitter: FaXTwitter,
  Dribbble: FaDribbble,
  Youtube: FaYoutube,
  Globe,
};

// Only show three social icons in the nav (matches reference)
const NAV_SOCIAL = SOCIAL_LINKS.slice(0, 3);

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBase =
    "fixed top-0 left-0 right-0 z-50 transition-all duration-300";
  const navBg = scrolled
    ? "bg-[#1A1A1A]/95 backdrop-blur-sm shadow-lg"
    : "bg-transparent";

  return (
    <header className={`${navBase} ${navBg}`} role="banner">
      <div className="container-site">
        {/* ── Desktop nav ── */}
        <nav
          className="hidden md:flex items-center justify-between h-16"
          aria-label="Primary navigation"
        >
          {/* Left links */}
          <ul className="flex items-center gap-8" role="list">
            {NAV_LINKS_LEFT.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-[family-name:var(--font-oswald)] text-xs font-medium tracking-[0.15em] uppercase text-white/80 hover:text-[#F5921E] transition-colors duration-150"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Center logo + socials */}
          <div className="flex flex-col items-center gap-1.5">
            <Link
              href="#home"
              className="font-[family-name:var(--font-oswald)] text-2xl font-bold tracking-wide text-white hover:text-[#F5921E] transition-colors duration-150"
              aria-label={`${SITE.name} — home`}
            >
              {SITE.logoText}
            </Link>
            <div className="flex items-center gap-3">
              {NAV_SOCIAL.map((s) => {
                const Icon = ICON_MAP[s.icon] ?? Globe;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-white/60 hover:text-[#F5921E] transition-colors duration-150"
                  >
                    <Icon size={13} strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right links */}
          <ul className="flex items-center gap-8" role="list">
            {NAV_LINKS_RIGHT.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-[family-name:var(--font-oswald)] text-xs font-medium tracking-[0.15em] uppercase text-white/80 hover:text-[#F5921E] transition-colors duration-150"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Mobile nav bar — spacer mirrors hamburger width to center the wordmark ── */}
        <div className="md:hidden flex items-center justify-between h-14">
          {/* Invisible spacer same width as hamburger — keeps wordmark visually centered */}
          <div className="w-11 h-11 flex-shrink-0" aria-hidden="true" />

          <Link
            href="#home"
            className="font-[family-name:var(--font-oswald)] text-[22px] font-bold text-white hover:text-[#F5921E] transition-colors duration-150"
            aria-label={`${SITE.name} — home`}
          >
            {SITE.logoText}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-11 h-11 flex-shrink-0 flex items-center justify-center text-white rounded focus-visible:outline-2 focus-visible:outline-[#F5921E]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu panel ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#1A1A1A]/98 backdrop-blur-sm border-t border-white/10"
          role="dialog"
          aria-label="Navigation menu"
        >
          <nav className="container-site py-6 flex flex-col gap-4">
            {[...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-oswald)] text-sm font-medium tracking-widest uppercase text-white/80 hover:text-[#F5921E] active:text-[#F5921E] transition-colors py-3 min-h-[44px] flex items-center border-b border-white/10"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-2">
              {NAV_SOCIAL.map((s) => {
                const Icon = ICON_MAP[s.icon] ?? Globe;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-white/60 hover:text-[#F5921E] transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      )}

      {/* Thin orange bottom border on scroll */}
      {scrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[#F5921E]/40" />
      )}
    </header>
  );
}
