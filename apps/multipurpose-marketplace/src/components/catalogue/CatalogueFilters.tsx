"use client";

import { X } from "lucide-react";
import type { FilterState, SortOption } from "@/types/commerce";
import { categories } from "@/data/categories";

interface CatalogueFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
  onClose?: () => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const priceRanges: { label: string; range: [number, number] | null }[] = [
  { label: "All prices", range: null },
  { label: "Under ₱500", range: [0, 500] },
  { label: "₱500 – ₱2,000", range: [500, 2000] },
  { label: "₱2,000 – ₱5,000", range: [2000, 5000] },
  { label: "₱5,000 – ₱15,000", range: [5000, 15000] },
  { label: "Over ₱15,000", range: [15000, 99999] },
];

const ratingOptions = [
  { value: 0, label: "All ratings" },
  { value: 4.5, label: "4.5 & up" },
  { value: 4, label: "4.0 & up" },
  { value: 3.5, label: "3.5 & up" },
];

export default function CatalogueFilters({
  filters,
  onChange,
  resultCount,
  onClose,
}: CatalogueFiltersProps) {
  function update(patch: Partial<FilterState>) {
    onChange({ ...filters, ...patch });
  }

  return (
    <div className="space-y-6">
      {/* Header (mobile) */}
      {onClose && (
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E2]">
          <span className="font-bold text-[#1A1A1A]">
            Filters · {resultCount} result{resultCount !== 1 ? "s" : ""}
          </span>
          <button
            onClick={onClose}
            aria-label="Close filters"
            className="p-1.5 rounded hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Sort */}
      <div>
        <label
          htmlFor="catalogue-sort"
          className="block text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2"
        >
          Sort by
        </label>
        <select
          id="catalogue-sort"
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value as SortOption })}
          className="w-full border border-[#E5E5E2] rounded-md px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#EF233C] focus:ring-1 focus:ring-[#EF233C] bg-white"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Department */}
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">
          Department
        </legend>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="radio"
              name="cat-filter"
              value="all"
              checked={filters.category === "all" || !filters.category}
              onChange={() => update({ category: "all", subcategory: "" })}
              className="accent-[#EF233C]"
            />
            <span className="text-sm text-[#1A1A1A] group-hover:text-[#EF233C]">All departments</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="cat-filter"
                value={cat.slug}
                checked={filters.category === cat.slug}
                onChange={() => update({ category: cat.slug, subcategory: "" })}
                className="accent-[#EF233C]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#EF233C]">{cat.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Availability */}
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">
          Availability
        </legend>
        <div className="space-y-1.5">
          {[
            { value: "all", label: "All items" },
            { value: "in_stock", label: "In stock only" },
          ].map((o) => (
            <label key={o.value} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="avail-filter"
                value={o.value}
                checked={filters.availability === o.value}
                onChange={() => update({ availability: o.value })}
                className="accent-[#EF233C]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#EF233C]">{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Price range */}
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">
          Price range
        </legend>
        <div className="space-y-1.5">
          {priceRanges.map((pr) => (
            <label key={pr.label} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="price-filter"
                checked={JSON.stringify(filters.priceRange) === JSON.stringify(pr.range)}
                onChange={() => update({ priceRange: pr.range })}
                className="accent-[#EF233C]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#EF233C]">{pr.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Rating */}
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-2">
          Minimum rating
        </legend>
        <div className="space-y-1.5">
          {ratingOptions.map((ro) => (
            <label key={ro.value} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="rating-filter"
                checked={filters.minRating === ro.value}
                onChange={() => update({ minRating: ro.value })}
                className="accent-[#EF233C]"
              />
              <span className="text-sm text-[#1A1A1A] group-hover:text-[#EF233C]">{ro.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Clear */}
      <button
        onClick={() =>
          onChange({
            search: "",
            category: "all",
            subcategory: "",
            availability: "all",
            priceRange: null,
            minRating: 0,
            sort: "featured",
          })
        }
        className="w-full py-2 text-sm font-semibold text-[#EF233C] border border-[#EF233C] rounded-md hover:bg-red-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
      >
        Clear all filters
      </button>
    </div>
  );
}
