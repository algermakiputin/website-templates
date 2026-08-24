"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { products } from "@/data/products";
import { Product, ProductCategory, ProductAudience } from "@/types/commerce";
import ProductCard from "@/components/product/ProductCard";

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "clothing", label: "Clothing" },
  { value: "footwear", label: "Footwear" },
  { value: "bags", label: "Bags" },
  { value: "accessories", label: "Accessories" },
];

const AUDIENCES: { value: ProductAudience | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "women", label: "Women" },
  { value: "men", label: "Men" },
  { value: "unisex", label: "Unisex" },
];

const PRICE_GROUPS = [
  { label: "All prices", min: 0, max: Infinity },
  { label: "Under ₱2,000", min: 0, max: 2000 },
  { label: "₱2,000 – ₱5,000", min: 2000, max: 5000 },
  { label: "₱5,000 – ₱10,000", min: 5000, max: 10000 },
  { label: "Over ₱10,000", min: 10000, max: Infinity },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function sortProducts(list: Product[], sort: SortOption): Product[] {
  switch (sort) {
    case "price-asc":
      return [...list].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...list].sort((a, b) => b.price - a.price);
    case "newest":
      return [...list].sort((a) => (a.badge === "new" ? -1 : 1));
    default:
      return list;
  }
}

interface FilterPanelProps {
  category: ProductCategory | "all";
  setCategory: (v: ProductCategory | "all") => void;
  audience: ProductAudience | "all";
  setAudience: (v: ProductAudience | "all") => void;
  priceGroup: number;
  setPriceGroup: (v: number) => void;
  hasFilters: boolean;
  clearFilters: () => void;
}

function FilterPanel({
  category,
  setCategory,
  audience,
  setAudience,
  priceGroup,
  setPriceGroup,
  hasFilters,
  clearFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-7">
      {/* Category */}
      <fieldset>
        <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-[#121212] mb-3">
          Category
        </legend>
        <div className="space-y-2">
          {CATEGORIES.map((c) => (
            <label key={c.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value={c.value}
                checked={category === c.value}
                onChange={() => setCategory(c.value as ProductCategory | "all")}
                className="accent-[#E43D3D]"
              />
              <span className="text-sm text-[#3C3C3C] group-hover:text-[#121212] transition-colors duration-100">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Audience */}
      <fieldset>
        <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-[#121212] mb-3">
          For
        </legend>
        <div className="space-y-2">
          {AUDIENCES.map((a) => (
            <label key={a.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="audience"
                value={a.value}
                checked={audience === a.value}
                onChange={() => setAudience(a.value as ProductAudience | "all")}
                className="accent-[#E43D3D]"
              />
              <span className="text-sm text-[#3C3C3C] group-hover:text-[#121212] transition-colors duration-100">
                {a.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Price */}
      <fieldset>
        <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-[#121212] mb-3">
          Price
        </legend>
        <div className="space-y-2">
          {PRICE_GROUPS.map((pg, i) => (
            <label key={pg.label} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="priceGroup"
                value={i}
                checked={priceGroup === i}
                onChange={() => setPriceGroup(i)}
                className="accent-[#E43D3D]"
              />
              <span className="text-sm text-[#3C3C3C] group-hover:text-[#121212] transition-colors duration-100">
                {pg.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="text-xs font-medium text-[#E43D3D] hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}

export default function ShopClient() {
  const searchParams = useSearchParams();

  // Derive initial values from URL params — no useEffect needed
  const initialSearch = searchParams.get("q") ?? "";
  const initialCategory = (searchParams.get("category") as ProductCategory | null) ?? "all";
  const initialAudience = (searchParams.get("audience") as ProductAudience | null) ?? "all";
  const initialSort: SortOption = searchParams.get("badge") === "new" ? "newest" : "featured";

  const [category, setCategory] = useState<ProductCategory | "all">(initialCategory);
  const [audience, setAudience] = useState<ProductAudience | "all">(initialAudience);
  const [priceGroup, setPriceGroup] = useState(0);
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [search, setSearch] = useState(initialSearch);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products;
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (audience !== "all")
      list = list.filter(
        (p) => p.audience === audience || p.audience === "unisex"
      );
    const pg = PRICE_GROUPS[priceGroup];
    if (priceGroup !== 0)
      list = list.filter((p) => p.price >= pg.min && p.price < pg.max);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return sortProducts(list, sort);
  }, [category, audience, priceGroup, sort, search]);

  const hasFilters =
    category !== "all" || audience !== "all" || priceGroup !== 0 || search !== "";

  const clearFilters = () => {
    setCategory("all");
    setAudience("all");
    setPriceGroup(0);
    setSearch("");
    setSort("featured");
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-8 md:py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight mb-1">
          Shop
        </h1>
        <div className="w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
      </div>

      {/* Search + sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="w-full px-4 py-2.5 text-sm border border-[#E0DDD8] rounded-sm bg-white text-[#121212] placeholder-[#9E9E9E] outline-none focus:border-[#121212] transition-colors duration-150"
          />
        </div>

        <div className="relative">
          <label htmlFor="sort-select" className="sr-only">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="appearance-none w-full sm:w-auto pl-4 pr-9 py-2.5 text-sm border border-[#E0DDD8] rounded-sm bg-white text-[#121212] outline-none focus:border-[#121212] cursor-pointer transition-colors duration-150"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F6F6F] pointer-events-none"
          />
        </div>

        <button
          onClick={() => setFilterDrawerOpen(true)}
          className="lg:hidden flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E0DDD8] rounded-sm text-sm font-medium text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150"
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasFilters && (
            <span className="w-5 h-5 flex items-center justify-center bg-[#E43D3D] text-white text-[10px] rounded-full">
              !
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-52 flex-shrink-0">
          <div className="sticky top-24">
            <FilterPanel
              category={category}
              setCategory={setCategory}
              audience={audience}
              setAudience={setAudience}
              priceGroup={priceGroup}
              setPriceGroup={setPriceGroup}
              hasFilters={hasFilters}
              clearFilters={clearFilters}
            />
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-[#6F6F6F]">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {search && ` for "${search}"`}
            </p>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs font-medium text-[#6F6F6F] hover:text-[#E43D3D] transition-colors duration-150"
              >
                <X size={12} />
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[#6F6F6F] text-base mb-2">No products found.</p>
              <p className="text-sm text-[#9E9E9E] mb-4">
                Try adjusting your filters or search.
              </p>
              <button
                onClick={clearFilters}
                className="text-sm font-medium text-[#121212] underline underline-offset-2 hover:text-[#E43D3D] transition-colors duration-150"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} priority={i < 4} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setFilterDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute top-0 left-0 bottom-0 w-72 bg-[#FAF9F7] flex flex-col">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E0DDD8] flex-shrink-0">
              <h2 className="font-semibold text-sm text-[#121212]">Filters</h2>
              <button
                onClick={() => setFilterDrawerOpen(false)}
                aria-label="Close filters"
                className="p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel
                category={category}
                setCategory={setCategory}
                audience={audience}
                setAudience={setAudience}
                priceGroup={priceGroup}
                setPriceGroup={setPriceGroup}
                hasFilters={hasFilters}
                clearFilters={clearFilters}
              />
            </div>
            <div className="p-5 border-t border-[#E0DDD8] flex-shrink-0">
              <button
                onClick={() => setFilterDrawerOpen(false)}
                className="w-full py-3 bg-[#121212] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#2A2A2A] transition-colors duration-150"
              >
                Show {filtered.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
