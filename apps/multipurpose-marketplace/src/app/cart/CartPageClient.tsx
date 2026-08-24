"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight, AlertCircle } from "lucide-react";
import { useCommerce } from "@/context/commerce-context";
import { formatPrice } from "@/lib/currency";
import { site } from "@/data/site";

export default function CartPageClient() {
  const { cart, cartSubtotal, cartCount, removeFromCart, updateQuantity, clearCart } =
    useCommerce();
  const threshold = site.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);

  if (cartCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-5">
        <ShoppingCart size={56} className="text-[#E5E5E2]" />
        <h2 className="text-xl font-black text-[#1A1A1A]">Your cart is empty</h2>
        <p className="text-[#686868] text-sm">Add some products and they&apos;ll appear here.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[#EF233C] text-white font-bold px-6 py-3 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
        >
          Start shopping
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Items */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A]">
            Items ({cartCount})
          </h2>
          <button
            onClick={clearCart}
            className="text-xs text-[#686868] hover:text-[#EF233C] focus:outline-none focus-visible:underline"
          >
            Clear all
          </button>
        </div>

        <div className="bg-white border border-[#E5E5E2] rounded-lg divide-y divide-[#E5E5E2]">
          {cart.items.map((item, idx) => (
            <div key={`${item.productId}-${idx}`} className="flex gap-4 p-4">
              <div className="w-20 h-20 bg-[#F5F5F3] rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.slug}`}
                  className="text-sm font-semibold text-[#1A1A1A] hover:text-[#EF233C] line-clamp-2 focus:outline-none focus-visible:underline"
                >
                  {item.name}
                </Link>
                {item.selectedVariants && (
                  <div className="mt-1">
                    {Object.entries(item.selectedVariants).map(([k, v]) => (
                      <span key={k} className="text-xs text-[#686868]">
                        {k}: {v}{" "}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C]"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C]"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#686868] hover:text-[#EF233C] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C] rounded"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
        {/* Shipping progress */}
        <div className="bg-white border border-[#E5E5E2] rounded-lg p-4">
          <p className="text-xs text-[#686868] mb-2">
            {remaining > 0
              ? `Add ${formatPrice(remaining)} more for free shipping`
              : "You qualify for free shipping!"}
          </p>
          <div className="w-full h-2 bg-[#E5E5E2] rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Totals */}
        <div className="bg-white border border-[#E5E5E2] rounded-lg p-4 space-y-3">
          <h2 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A]">
            Order summary
          </h2>
          <div className="flex justify-between text-sm">
            <span className="text-[#686868]">Subtotal ({cartCount} items)</span>
            <span className="font-semibold">{formatPrice(cartSubtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#686868]">Shipping</span>
            <span className="font-semibold text-emerald-600">
              {cartSubtotal >= threshold ? "Free" : formatPrice(99)}
            </span>
          </div>
          <hr className="border-[#E5E5E2]" />
          <div className="flex justify-between">
            <span className="font-bold">Total</span>
            <span className="font-black text-lg">
              {formatPrice(cartSubtotal + (cartSubtotal >= threshold ? 0 : 99))}
            </span>
          </div>

          {/* Checkout notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-md p-3 flex items-start gap-2">
            <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800">
              This portfolio template does not process payments. Connect Shopify, WooCommerce or another commerce platform for real inventory, orders and checkout.
            </p>
          </div>

          <button
            disabled
            className="w-full bg-[#EF233C]/30 text-white font-bold py-3 rounded-md cursor-not-allowed text-sm"
            aria-disabled="true"
          >
            Proceed to checkout (demo)
          </button>
        </div>
      </div>
    </div>
  );
}
