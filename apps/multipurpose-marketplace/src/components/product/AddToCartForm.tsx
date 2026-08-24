"use client";

import { useState } from "react";
import { ShoppingCart, Heart, Minus, Plus } from "lucide-react";
import type { Product } from "@/types/commerce";
import { useCommerce } from "@/context/commerce-context";

export default function AddToCartForm({ product }: { product: Product }) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, openCartDrawer } =
    useCommerce();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [variantError, setVariantError] = useState<string | null>(null);
  const wished = isInWishlist(product.id);

  const hasVariants = product.variants && product.variants.length > 0;
  const img = product.images[0];

  function selectVariant(type: string, option: string) {
    setSelectedVariants((prev) => ({ ...prev, [type]: option }));
    setVariantError(null);
  }

  function handleAddToCart() {
    if (hasVariants) {
      const missing = product.variants!.find((v) => !selectedVariants[v.type]);
      if (missing) {
        setVariantError(`Please select a ${missing.type}.`);
        return;
      }
    }
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: img,
      quantity,
      selectedVariants: hasVariants ? selectedVariants : undefined,
    });
    openCartDrawer();
  }

  function handleWishlist() {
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
    <div className="space-y-4">
      {/* Variants */}
      {product.variants?.map((variant) => (
        <div key={variant.type}>
          <p className="text-sm font-semibold text-[#1A1A1A] mb-2 capitalize">
            {variant.type}
            {selectedVariants[variant.type] && (
              <span className="font-normal text-[#686868] ml-2">
                — {selectedVariants[variant.type]}
              </span>
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((opt) => (
              <button
                key={opt}
                onClick={() => selectVariant(variant.type, opt)}
                aria-pressed={selectedVariants[variant.type] === opt}
                className={`px-3 py-1.5 text-sm rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] ${
                  selectedVariants[variant.type] === opt
                    ? "border-[#EF233C] bg-red-50 text-[#EF233C] font-semibold"
                    : "border-[#E5E5E2] text-[#1A1A1A] hover:border-[#EF233C]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}
      {variantError && (
        <p role="alert" className="text-sm text-[#EF233C] font-medium">
          {variantError}
        </p>
      )}

      {/* Quantity */}
      <div>
        <p className="text-sm font-semibold text-[#1A1A1A] mb-2">Quantity</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-10 h-10 rounded-md border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <Minus size={14} />
          </button>
          <span
            className="w-12 text-center text-sm font-bold"
            aria-live="polite"
            aria-label={`Quantity: ${quantity}`}
          >
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-10 h-10 rounded-md border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Inventory */}
      <p className={`text-sm font-semibold ${
        product.inventory === "in_stock"
          ? "text-emerald-600"
          : product.inventory === "low_stock"
          ? "text-amber-600"
          : "text-[#686868]"
      }`}>
        {product.inventory === "in_stock"
          ? "In stock"
          : product.inventory === "low_stock"
          ? "Only a few left"
          : "Out of stock"}
      </p>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={product.inventory === "out_of_stock"}
          className="flex-1 flex items-center justify-center gap-2 bg-[#EF233C] text-white font-bold py-3 rounded-md hover:bg-[#c9122a] disabled:bg-[#E5E5E2] disabled:text-[#686868] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-2"
        >
          <ShoppingCart size={16} />
          {product.inventory === "out_of_stock" ? "Sold out" : "Add to cart"}
        </button>
        <button
          onClick={handleWishlist}
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={wished}
          className={`w-12 h-12 flex-shrink-0 rounded-md border flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-2 ${
            wished
              ? "border-[#EF233C] bg-red-50 text-[#EF233C]"
              : "border-[#E5E5E2] text-[#686868] hover:border-[#EF233C] hover:text-[#EF233C]"
          }`}
        >
          <Heart size={18} className={wished ? "fill-[#EF233C]" : ""} />
        </button>
      </div>
    </div>
  );
}
