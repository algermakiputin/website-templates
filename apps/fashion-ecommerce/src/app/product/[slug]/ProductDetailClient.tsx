"use client";

import { useState, useId } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Heart, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Product } from "@/types/commerce";
import { useCart } from "@/context/cart-context";

interface ProductDetailClientProps {
  product: Product;
  formattedPrice: string;
  formattedOriginalPrice?: string;
}

export default function ProductDetailClient({
  product,
  formattedPrice,
  formattedOriginalPrice,
}: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem, openDrawer } = useCart();
  const uid = useId();
  const sizeErrorId = `size-error-${uid}`;

  const requiresSize = product.sizes.length > 0;
  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    if (requiresSize && !selectedSize) {
      setSizeError("Please select a size before adding to your bag.");
      return;
    }
    setSizeError("");
    addItem({ product, quantity, selectedSize, selectedColor });
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      openDrawer();
    }, 600);
  };

  const INVENTORY_MESSAGES: Record<string, string> = {
    in_stock: "In stock",
    low_stock: "Only a few left — order soon",
    out_of_stock: "Out of stock",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
      {/* Gallery */}
      <div className="space-y-3">
        {/* Main image */}
        <div className="relative aspect-[3/4] bg-[#F1F1EF] rounded-sm overflow-hidden">
          <Image
            src={product.images[activeImage] ?? product.images[0]}
            alt={`${product.name} — view ${activeImage + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {product.badge && (
            <span
              className={`absolute top-3 left-3 text-[10px] font-semibold tracking-widest uppercase px-2 py-1 rounded-sm ${
                product.badge === "sale"
                  ? "bg-[#E43D3D] text-white"
                  : product.badge === "bestseller"
                  ? "bg-[#F1F1EF] text-[#121212]"
                  : "bg-[#121212] text-white"
              }`}
            >
              {product.badge === "bestseller" ? "Best Seller" : product.badge.charAt(0).toUpperCase() + product.badge.slice(1)}
            </span>
          )}
        </div>
        {/* Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={activeImage === i}
                className={`flex-shrink-0 relative w-20 h-24 rounded-sm overflow-hidden border-2 transition-colors duration-150 ${
                  activeImage === i ? "border-[#121212]" : "border-transparent"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${i + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-5">
          {/* Title & price */}
          <div>
            <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#6F6F6F] mb-1.5 capitalize">
              {product.audience !== "unisex" ? `${product.audience}'s ` : ""}{product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight leading-snug mb-3">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[#121212]">{formattedPrice}</span>
              {formattedOriginalPrice && (
                <span className="text-sm text-[#9E9E9E] line-through">{formattedOriginalPrice}</span>
              )}
              {discountPct && (
                <span className="text-sm font-semibold text-[#E43D3D]">−{discountPct}%</span>
              )}
            </div>
          </div>

          {/* Inventory status */}
          <p
            className={`text-sm font-medium ${
              product.inventory === "low_stock"
                ? "text-[#E43D3D]"
                : product.inventory === "out_of_stock"
                ? "text-[#9E9E9E]"
                : "text-[#4A9E6F]"
            }`}
          >
            {INVENTORY_MESSAGES[product.inventory]}
          </p>

          {/* Description */}
          <p className="text-sm text-[#3C3C3C] leading-relaxed">{product.description}</p>

          {/* Colour */}
          {product.colors.length > 0 && (
            <fieldset>
              <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-[#121212] mb-3">
                Colour:{" "}
                <span className="font-normal normal-case tracking-normal text-[#3C3C3C]">
                  {selectedColor}
                </span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    aria-pressed={selectedColor === color.name}
                    title={color.name}
                    className={`w-8 h-8 rounded-full border-2 transition-all duration-150 ${
                      selectedColor === color.name
                        ? "border-[#121212] scale-110"
                        : "border-transparent hover:border-[#9E9E9E]"
                    }`}
                    style={{ backgroundColor: color.hex, outline: "1px solid #E0DDD8", outlineOffset: selectedColor === color.name ? "2px" : "0" }}
                  />
                ))}
              </div>
            </fieldset>
          )}

          {/* Size */}
          {product.sizes.length > 0 && (
            <fieldset>
              <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-[#121212] mb-3">
                Size
              </legend>
              <div
                className="flex flex-wrap gap-2"
                aria-describedby={sizeError ? sizeErrorId : undefined}
              >
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError("");
                    }}
                    aria-pressed={selectedSize === size}
                    className={`min-w-[48px] h-10 px-3 text-sm font-medium border transition-colors duration-150 rounded-sm ${
                      selectedSize === size
                        ? "bg-[#121212] text-white border-[#121212]"
                        : "border-[#E0DDD8] text-[#121212] hover:border-[#121212]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p
                  id={sizeErrorId}
                  role="alert"
                  className="mt-2 text-xs text-[#E43D3D] font-medium"
                >
                  {sizeError}
                </p>
              )}
            </fieldset>
          )}

          {/* Quantity + Add to cart */}
          {product.inventory !== "out_of_stock" && (
            <div className="flex gap-3">
              <div className="flex items-center border border-[#E0DDD8] rounded-sm">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-3 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 text-sm font-semibold text-[#121212] min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-3 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wide rounded-sm transition-colors duration-150 min-h-[44px] ${
                  addedFeedback
                    ? "bg-[#4A9E6F] text-white"
                    : "bg-[#E43D3D] text-white hover:bg-[#CC3030]"
                }`}
              >
                <ShoppingBag size={16} />
                {addedFeedback ? "Added to bag!" : "Add to bag"}
              </button>
            </div>
          )}

          <button
            aria-label="Add to wishlist"
            className="flex items-center gap-2 text-sm text-[#6F6F6F] hover:text-[#121212] transition-colors duration-150"
          >
            <Heart size={15} />
            Add to wishlist
          </button>

          {/* Shipping & returns */}
          <div className="border-t border-[#E0DDD8] pt-5 space-y-3">
            <div className="flex items-start gap-3 text-sm text-[#3C3C3C]">
              <Truck size={15} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
              <span>Free shipping on orders over ₱3,500. Standard delivery 3–5 business days.</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#3C3C3C]">
              <RotateCcw size={15} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
              <span>Free returns within 30 days of delivery.</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#3C3C3C]">
              <ShieldCheck size={15} className="flex-shrink-0 mt-0.5 text-[#6F6F6F]" />
              <span>Secure checkout with encrypted payment.</span>
            </div>
          </div>

          {/* Cart live region */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            {addedFeedback ? `${product.name} has been added to your bag.` : ""}
          </div>
        </div>
      </div>
    </div>
  );
}
