"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";
import type { Product } from "@/types/commerce";
import { formatPrice, discountPercent } from "@/lib/currency";
import StarRating from "@/components/ui/StarRating";
import Badge from "@/components/ui/Badge";
import { useCommerce } from "@/context/commerce-context";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } =
    useCommerce();
  const wished = isInWishlist(product.id);
  const img = product.images[0];
  const hasVariants = product.variants && product.variants.length > 0;
  const discount =
    product.originalPrice
      ? discountPercent(product.originalPrice, product.price)
      : null;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    if (hasVariants) return; // open details instead
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: img,
      quantity: 1,
    });
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    if (wished) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: img,
        category: product.category,
        rating: product.rating,
        reviewCount: product.reviewCount,
      });
    }
  }

  return (
    <article className="group relative bg-white rounded-lg border border-[#E5E5E2] overflow-hidden flex flex-col transition-shadow duration-150 hover:shadow-md focus-within:shadow-md">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="block relative overflow-hidden bg-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-inset"
        aria-label={product.name}
        tabIndex={0}
      >
        <div className={compact ? "aspect-square" : "aspect-[4/3]"}>
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </div>
        {product.badge && (
          <span className="absolute top-2 left-2">
            <Badge badge={product.badge} />
          </span>
        )}
        {discount && (
          <span className="absolute top-2 right-2 bg-[#EF233C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            -{discount}%
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-3 gap-1.5">
        <p className="text-[10px] font-medium uppercase tracking-widest text-[#EF233C]">
          {product.category.replace("-", " ")}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="text-sm font-semibold text-[#1A1A1A] leading-snug hover:text-[#EF233C] transition-colors focus:outline-none focus-visible:underline line-clamp-2"
        >
          {product.name}
        </Link>
        {!compact && (
          <p className="text-xs text-[#686868] line-clamp-2">{product.shortDescription}</p>
        )}
        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />

        {/* Pricing */}
        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-sm font-bold text-[#1A1A1A]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#686868] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-1">
          {hasVariants ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex-1 text-center text-xs font-semibold bg-[#EF233C] text-white py-2 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-1"
            >
              See options
            </Link>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={product.inventory === "out_of_stock"}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#EF233C] text-white py-2 rounded-md hover:bg-[#c9122a] disabled:bg-[#E5E5E2] disabled:text-[#686868] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-1"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart size={13} />
              {product.inventory === "out_of_stock" ? "Sold out" : "Add to cart"}
            </button>
          )}
          <button
            onClick={handleWishlist}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wished}
            className={`p-2 rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-1 ${
              wished
                ? "border-[#EF233C] text-[#EF233C] bg-red-50"
                : "border-[#E5E5E2] text-[#686868] hover:border-[#EF233C] hover:text-[#EF233C]"
            }`}
          >
            <Heart size={14} className={wished ? "fill-[#EF233C]" : ""} />
          </button>
        </div>
      </div>
    </article>
  );
}
