"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Truck, RotateCcw, Info } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/currency";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function CartPageClient() {
  const { state, removeItem, updateQuantity, clearCart, subtotal, itemCount } = useCart();
  const [checkoutClicked, setCheckoutClicked] = useState(false);

  const remaining = Math.max(siteConfig.freeShippingThreshold - subtotal, 0);
  const progress = Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100);
  const shippingCost = subtotal >= siteConfig.freeShippingThreshold ? 0 : 250;

  const suggestedProducts = products
    .filter((p) => !state.items.some((i) => i.product.id === p.id))
    .slice(0, 4);

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight">
          Your Bag
        </h1>
        {itemCount > 0 && (
          <p className="mt-1 text-sm text-[#6F6F6F]">
            {itemCount} item{itemCount !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      {state.items.length === 0 ? (
        <div className="py-24 flex flex-col items-center text-center gap-5">
          <ShoppingBag size={48} className="text-[#E0DDD8]" />
          <h2 className="text-lg font-semibold text-[#121212]">Your bag is empty</h2>
          <p className="text-sm text-[#6F6F6F] max-w-xs">
            Looks like you haven&apos;t added anything yet. Browse the collection to
            get started.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#121212] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#2A2A2A] transition-colors duration-150"
          >
            Browse collection
            <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
          {/* Items column */}
          <div>
            {/* Free shipping progress */}
            <div className="mb-6 p-4 bg-[#F1F1EF] rounded-sm border border-[#E0DDD8]">
              <p className="text-xs text-[#3C3C3C] mb-2">
                {remaining > 0
                  ? `Add ${formatPrice(remaining)} more to unlock free shipping`
                  : "You've unlocked free shipping!"}
              </p>
              <div className="h-1.5 bg-[#E0DDD8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E43D3D] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>

            {/* Items list */}
            <ul className="divide-y divide-[#E0DDD8] border-t border-[#E0DDD8]">
              {state.items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-5 py-6"
                >
                  <div className="flex-shrink-0 w-24 h-32 bg-[#F1F1EF] rounded-sm overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={96}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link
                          href={`/product/${item.product.slug}/`}
                          className="text-sm font-semibold text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 leading-snug"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-[11px] text-[#6F6F6F] capitalize mt-0.5">
                          {item.product.category}
                        </p>
                      </div>
                      <button
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() =>
                          removeItem(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="flex-shrink-0 p-1 text-[#9E9E9E] hover:text-[#E43D3D] transition-colors duration-150 min-h-[32px] min-w-[32px] flex items-center justify-center"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="mt-1.5 text-xs text-[#6F6F6F] space-y-0.5">
                      {item.selectedSize && (
                        <p>
                          Size: <span className="font-medium text-[#3C3C3C]">{item.selectedSize}</span>
                        </p>
                      )}
                      <p>
                        Colour: <span className="font-medium text-[#3C3C3C]">{item.selectedColor}</span>
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center border border-[#E0DDD8] rounded-sm">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1
                            )
                          }
                          className="px-2.5 py-2 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[36px] min-w-[36px] flex items-center justify-center"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-semibold text-[#121212] min-w-[2.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity + 1
                            )
                          }
                          className="px-2.5 py-2 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[36px] min-w-[36px] flex items-center justify-center"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#121212]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex justify-end mt-4">
              <button
                onClick={clearCart}
                className="text-xs font-medium text-[#9E9E9E] hover:text-[#E43D3D] transition-colors duration-150 underline underline-offset-2"
              >
                Clear bag
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div>
            <div className="border border-[#E0DDD8] rounded-sm p-6 space-y-4 sticky top-24">
              <h2 className="font-semibold text-[#121212] text-base">Order Summary</h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#3C3C3C]">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#3C3C3C]">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E0DDD8] pt-4 flex justify-between font-semibold text-[#121212]">
                <span>Estimated total</span>
                <span>{formatPrice(subtotal + shippingCost)}</span>
              </div>

              <button
                onClick={() => setCheckoutClicked(true)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#E43D3D] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#CC3030] transition-colors duration-150"
              >
                Continue to demo checkout
                <ArrowRight size={15} />
              </button>

              {checkoutClicked && (
                <div
                  role="alert"
                  className="flex gap-2.5 p-3 bg-[#FAF0F0] border border-[#E43D3D]/30 rounded-sm text-xs text-[#3C3C3C] leading-relaxed"
                >
                  <Info size={14} className="flex-shrink-0 mt-0.5 text-[#E43D3D]" />
                  <span>
                    This portfolio template does not process payments. Connect
                    Shopify, WooCommerce, or another commerce provider for live
                    checkout.
                  </span>
                </div>
              )}

              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 text-xs text-[#6F6F6F]">
                  <Truck size={13} />
                  Free shipping over {formatPrice(siteConfig.freeShippingThreshold)}
                </div>
                <div className="flex items-center gap-2 text-xs text-[#6F6F6F]">
                  <RotateCcw size={13} />
                  Free 30-day returns
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestedProducts.length > 0 && (
        <section
          aria-labelledby="suggestions-heading"
          className="mt-16 pt-10 border-t border-[#E0DDD8]"
        >
          <div className="mb-6">
            <h2
              id="suggestions-heading"
              className="text-xl font-bold text-[#121212] tracking-tight"
            >
              You might also like
            </h2>
            <div className="mt-1.5 w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
            {suggestedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
