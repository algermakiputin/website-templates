import { Product } from "@/types/commerce";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  priorityCount?: number;
}

const COL_CLASSES: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

export default function ProductGrid({
  products,
  columns = 4,
  priorityCount = 0,
}: ProductGridProps) {
  if (products.length === 0) return null;

  return (
    <div className={`grid ${COL_CLASSES[columns]} gap-x-4 gap-y-8 sm:gap-x-6`}>
      {products.map((product, i) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={i < priorityCount}
        />
      ))}
    </div>
  );
}
