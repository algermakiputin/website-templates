import type { Product } from "@/types/commerce";
import ProductCard from "@/components/product/ProductCard";
import { ShoppingBag } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export default function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <ShoppingBag size={48} className="text-[#E5E5E2]" />
        <p className="text-[#686868]">{emptyMessage ?? "No products found."}</p>
        <p className="text-sm text-[#686868]">Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
