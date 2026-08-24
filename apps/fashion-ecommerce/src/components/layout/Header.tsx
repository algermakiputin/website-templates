"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, User, Heart, ShoppingBag, X, Menu } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { navLinks } from "@/data/site";

export default function Header() {
  const { itemCount, openDrawer } = useCart();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#FAF9F7] border-b border-[#E0DDD8] transition-shadow duration-200 ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        {/* Main header row */}
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center h-16 gap-4">
            {/* Mobile menu trigger */}
            <button
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Menu size={20} />
            </button>

            {/* Wordmark */}
            <Link
              href="/"
              className="flex-shrink-0 font-bold tracking-[0.15em] text-[#121212] text-lg leading-none"
              aria-label="NORTH / LOOM — home"
            >
              NORTH / LOOM
            </Link>

            {/* Desktop nav */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-1 ml-8"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm text-[#3C3C3C] hover:text-[#121212] transition-colors duration-150 font-medium tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Controls */}
            <div className="flex items-center gap-1">
              <button
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
              <Link
                href="/account"
                aria-label="My account"
                className="hidden sm:flex p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] items-center justify-center"
              >
                <User size={20} />
              </Link>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="hidden sm:flex p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] items-center justify-center"
              >
                <Heart size={20} />
              </Link>
              <button
                aria-label={`Shopping cart, ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
                onClick={openDrawer}
                className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-[#121212] hover:text-[#E43D3D] transition-colors duration-150"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span
                    aria-live="polite"
                    className="text-xs font-semibold bg-[#E43D3D] text-white rounded-full w-5 h-5 flex items-center justify-center leading-none"
                  >
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="pb-4 animate-in">
              <form onSubmit={handleSearch} role="search">
                <label htmlFor="site-search" className="sr-only">
                  Search products
                </label>
                <div className="flex gap-2 border border-[#E0DDD8] rounded-[4px] overflow-hidden">
                  <input
                    ref={searchInputRef}
                    id="site-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for products…"
                    className="flex-1 px-4 py-2.5 text-sm bg-white text-[#121212] placeholder-[#9E9E9E] outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#121212] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors duration-150"
                  >
                    Search
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Panel */}
          <div
            ref={mobileMenuRef}
            className="absolute top-0 left-0 bottom-0 w-72 bg-[#FAF9F7] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#E0DDD8]">
              <span className="font-bold tracking-[0.15em] text-[#121212] text-base">
                NORTH / LOOM
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>
            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto py-4"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-3.5 text-sm font-medium text-[#121212] hover:text-[#E43D3D] hover:bg-[#F1F1EF] transition-colors duration-150 border-b border-[#E0DDD8]/50"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="p-5 border-t border-[#E0DDD8]">
              <div className="flex gap-4">
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm text-[#6F6F6F] hover:text-[#121212] transition-colors duration-150"
                >
                  <User size={16} />
                  Account
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm text-[#6F6F6F] hover:text-[#121212] transition-colors duration-150"
                >
                  <Heart size={16} />
                  Wishlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
