import type { ProductBadge } from "@/types/commerce";

const styles: Record<ProductBadge, string> = {
  new: "bg-emerald-500 text-white",
  sale: "bg-[#EF233C] text-white",
  featured: "bg-[#191919] text-white",
  bestseller: "bg-amber-500 text-white",
};

const labels: Record<ProductBadge, string> = {
  new: "New",
  sale: "Sale",
  featured: "Featured",
  bestseller: "Best Seller",
};

export default function Badge({ badge }: { badge: ProductBadge }) {
  return (
    <span
      className={`inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${styles[badge]}`}
    >
      {labels[badge]}
    </span>
  );
}
