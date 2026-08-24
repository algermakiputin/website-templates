import type { Product, FilterState, SortOption } from "@/types/commerce";
import { products } from "@/data/products";

export function filterProducts(
  items: Product[],
  filters: Partial<FilterState>
): Product[] {
  return items.filter((p) => {
    if (
      filters.search &&
      !`${p.name} ${p.category} ${p.subcategory} ${p.tags.join(" ")}`
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.category && filters.category !== "all" && p.category !== filters.category) return false;
    if (filters.subcategory && p.subcategory !== filters.subcategory) return false;
    if (filters.availability === "in_stock" && p.inventory === "out_of_stock") return false;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (p.price < min || p.price > max) return false;
    }
    if (filters.minRating && p.rating < filters.minRating) return false;
    return true;
  });
}

export function sortProducts(items: Product[], sort: SortOption): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "newest":
      return sorted.filter((p) => p.isNew || p.badge === "new").concat(
        sorted.filter((p) => !p.isNew && p.badge !== "new")
      );
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products.filter((p) =>
    `${p.name} ${p.category} ${p.subcategory} ${p.tags.join(" ")}`
      .toLowerCase()
      .includes(q)
  );
}
