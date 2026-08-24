"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { FilterState } from "@/types/commerce";
import type { Product } from "@/types/commerce";
import CatalogueFilters from "@/components/catalogue/CatalogueFilters";
import ActiveFilterChips from "@/components/catalogue/ActiveFilterChips";
import ProductGrid from "@/components/catalogue/ProductGrid";
import { filterProducts, sortProducts } from "@/lib/catalogue";

const DEFAULT_FILTERS: FilterState = {
  search: "",
  category: "all",
  subcategory: "",
  availability: "all",
  priceRange: null,
  minRating: 0,
  sort: "featured",
};

interface Props {
  allProducts: Product[];
  initialSearch?: string;
  initialCategory?: string;
}

export default function ShopClient({ allProducts, initialSearch = "", initialCategory = "all" }: Props) {
  const [filters, setFilters] = useState<FilterState>(() => {
    // Lazy initializer reads URL params client-side; server-side uses props
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return {
        ...DEFAULT_FILTERS,
        search: params.get("search") ?? initialSearch,
        category: params.get("category") ?? initialCategory,
      };
    }
    return { ...DEFAULT_FILTERS, search: initialSearch, category: initialCategory };
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Close mobile drawer on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileFiltersOpen) setMobileFiltersOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileFiltersOpen]);

  useEffect(() => {
    if (mobileFiltersOpen) {
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileFiltersOpen]);

  const results = useMemo(() => {
    const filtered = filterProducts(allProducts, filters);
    return sortProducts(filtered, filters.sort);
  }, [allProducts, filters]);

  return (
    <div className="flex gap-6 items-start">
      {/* Desktop filter sidebar */}
      <aside className="hidden lg:block w-60 flex-shrink-0">
        <div className="bg-white border border-[#E5E5E2] rounded-lg p-5">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A] mb-5">
            Filters
          </h2>
          <CatalogueFilters
            filters={filters}
            onChange={setFilters}
            resultCount={results.length}
          />
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <p className="text-sm text-[#686868]">
            <span className="font-bold text-[#1A1A1A]">{results.length}</span>{" "}
            product{results.length !== 1 ? "s" : ""} found
          </p>
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-[#E5E5E2] text-sm font-semibold px-4 py-2 rounded-md hover:border-[#EF233C] hover:text-[#EF233C] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <SlidersHorizontal size={15} />
            Filters
          </button>
        </div>

        {/* Active chips */}
        <div className="mb-4">
          <ActiveFilterChips filters={filters} onChange={setFilters} />
        </div>

        <ProductGrid products={results} />
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            className="fixed inset-y-0 left-0 w-80 max-w-full bg-white z-50 overflow-y-auto p-5 shadow-2xl lg:hidden"
          >
            <CatalogueFilters
              filters={filters}
              onChange={(f) => { setFilters(f); setMobileFiltersOpen(false); }}
              resultCount={results.length}
              onClose={() => setMobileFiltersOpen(false)}
            />
          </aside>
        </>
      )}
    </div>
  );
}
