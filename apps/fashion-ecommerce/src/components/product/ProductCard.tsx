"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types/commerce";
import { formatPrice } from "@/lib/currency";
import { useCart } from "@/context/cart-context";

const BADGE_STYLES: Record<string, string> = {
  new: "bg-[#121212] text-white",
  sale: "bg-[#E43D3D] text-white",
  bestseller: "bg-[#F1F1EF] text-[#121212]",
};

const BADGE_LABELS: Record<string, string> = {
  new: "New",
  sale: "Sale",
  bestseller: "Best Seller",
};

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, openDrawer } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const firstSize = product.sizes[0] ?? "";
    const firstColor = product.colors[0]?.name ?? "";
    addItem({
      product,
      quantity: 1,
      selectedSize: firstSize,
      selectedColor: firstColor,
    });
    openDrawer();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((v) => !v);
  };

  const discountPct =
    product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null;

  return (
    <article className="group relative">
      <Link
        href={`/product/${product.slug}/`}
        className="block focus-visible:outline-none"
        tabIndex={0}
        aria-label={`${product.name} — ${formatPrice(product.price)}`}
      >
        {/* Image wrapper */}
        <div className="relative aspect-[3/4] bg-[#F1F1EF] overflow-hidden rounded-sm mb-3">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            priority={priority}
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-2 left-2 text-[10px] font-semibold tracking-widest uppercase px-2 py-1 rounded-sm ${BADGE_STYLES[product.badge]}`}
            >
              {BADGE_LABELS[product.badge]}
            </span>
          )}

          {/* Wishlist */}
          <button
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
            onClick={handleWishlist}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white/90 rounded-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-white"
          >
            <Heart
              size={14}
              className={wishlisted ? "fill-[#E43D3D] text-[#E43D3D]" : "text-[#121212]"}
            />
          </button>

          {/* Out of stock overlay */}
          {product.inventory === "out_of_stock" && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-xs font-semibold text-[#6F6F6F] tracking-widest uppercase">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-1">
          <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#6F6F6F]">
            {product.category}
          </p>
          <h3 className="text-sm font-medium text-[#121212] leading-snug line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#121212]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#9E9E9E] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {discountPct && (
              <span className="text-xs font-medium text-[#E43D3D]">
                −{discountPct}%
              </span>
            )}
          </div>
          {product.inventory === "low_stock" && (
            <p className="text-[10px] text-[#E43D3D] font-medium">
              Only a few left
            </p>
          )}
        </div>
      </Link>

      {/* Quick add */}
      {product.inventory !== "out_of_stock" && (
        <button
          onClick={handleQuickAdd}
          aria-label={`Quick add ${product.name} to cart`}
          className="mt-2.5 w-full flex items-center justify-center gap-2 py-2.5 border border-[#E0DDD8] text-xs font-semibold tracking-wide text-[#121212] hover:bg-[#121212] hover:text-white hover:border-[#121212] transition-colors duration-150 rounded-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <ShoppingBag size={13} />
          Add to bag
        </button>
      )}
    </article>
  );
}
