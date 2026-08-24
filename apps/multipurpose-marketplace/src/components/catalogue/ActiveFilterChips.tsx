"use client";

import { X } from "lucide-react";
import type { FilterState } from "@/types/commerce";
import { categories } from "@/data/categories";
import { formatPrice } from "@/lib/currency";

interface Props {
  filters: FilterState;
  onChange: (f: FilterState) => void;
}

export default function ActiveFilterChips({ filters, onChange }: Props) {
  const chips: { label: string; clear: () => void }[] = [];

  if (filters.search) {
    chips.push({ label: `Search: "${filters.search}"`, clear: () => onChange({ ...filters, search: "" }) });
  }
  if (filters.category && filters.category !== "all") {
    const cat = categories.find((c) => c.slug === filters.category);
    chips.push({ label: cat?.name ?? filters.category, clear: () => onChange({ ...filters, category: "all", subcategory: "" }) });
  }
  if (filters.availability === "in_stock") {
    chips.push({ label: "In stock", clear: () => onChange({ ...filters, availability: "all" }) });
  }
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    chips.push({
      label: max >= 99999 ? `Over ${formatPrice(min)}` : `${formatPrice(min)} – ${formatPrice(max)}`,
      clear: () => onChange({ ...filters, priceRange: null }),
    });
  }
  if (filters.minRating > 0) {
    chips.push({ label: `${filters.minRating}+ stars`, clear: () => onChange({ ...filters, minRating: 0 }) });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 items-center" aria-label="Active filters">
      {chips.map(({ label, clear }) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 bg-[#EF233C]/10 text-[#EF233C] text-xs font-semibold px-2.5 py-1.5 rounded-full"
        >
          {label}
          <button
            onClick={clear}
            aria-label={`Remove filter: ${label}`}
            className="hover:text-[#c9122a] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C] rounded-full"
          >
            <X size={12} />
          </button>
        </span>
      ))}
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
        className="text-xs text-[#686868] underline hover:text-[#EF233C] focus:outline-none focus-visible:text-[#EF233C]"
      >
        Clear all
      </button>
    </div>
  );
}
