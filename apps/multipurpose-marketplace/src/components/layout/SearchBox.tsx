"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { searchProducts } from "@/lib/catalogue";
import Link from "next/link";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(
    () => (query.trim().length >= 2 ? searchProducts(query).slice(0, 6) : []),
    [query]
  );
  const open = dropdownOpen && suggestions.length > 0;

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!query.trim()) return;
      setDropdownOpen(false);
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    },
    [query, router]
  );

  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        inputRef.current?.blur();
      }
    },
    []
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Search products">
        <label htmlFor="main-search" className="sr-only">
          Search products
        </label>
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#686868] pointer-events-none"
            aria-hidden
          />
          <input
            ref={inputRef}
            id="main-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setDropdownOpen(true); }}
            onFocus={() => setDropdownOpen(true)}
            onKeyDown={handleKey}
            placeholder="Search for products, brands and more…"
            autoComplete="off"
            className="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-[#E5E5E2] rounded-md text-[#1A1A1A] placeholder:text-[#686868] focus:outline-none focus:border-[#EF233C] focus:ring-1 focus:ring-[#EF233C]"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setDropdownOpen(false); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#686868] hover:text-[#1A1A1A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C] rounded"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </form>

      {open && suggestions.length > 0 && (
        <div
          className="absolute top-full mt-1 left-0 right-0 bg-white border border-[#E5E5E2] rounded-md shadow-lg z-50 overflow-hidden"
          role="listbox"
          aria-label="Search suggestions"
        >
          {suggestions.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              role="option"
              aria-selected={false}
              onClick={() => { setQuery(""); setDropdownOpen(false); }}
              className="flex items-center gap-3 px-3 py-2 hover:bg-[#F5F5F3] focus:outline-none focus-visible:bg-[#F5F5F3] text-sm"
            >
              <Search size={13} className="text-[#686868] flex-shrink-0" aria-hidden />
              <span className="truncate">
                <span className="font-medium">{p.name}</span>
                <span className="text-[#686868] ml-2 text-xs">{p.category.replace("-", " ")}</span>
              </span>
            </Link>
          ))}
          <Link
            href={`/shop?search=${encodeURIComponent(query)}`}
            onClick={() => { setDropdownOpen(false); }}
            className="flex items-center gap-2 px-3 py-2 bg-[#F5F5F3] text-sm font-semibold text-[#EF233C] hover:bg-[#E5E5E2] focus:outline-none focus-visible:bg-[#E5E5E2]"
          >
            See all results for &ldquo;{query}&rdquo;
          </Link>
        </div>
      )}
    </div>
  );
}
