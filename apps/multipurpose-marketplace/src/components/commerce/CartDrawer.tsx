"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ShoppingCart, Minus, Plus, Trash2 } from "lucide-react";
import { useCommerce } from "@/context/commerce-context";
import { formatPrice } from "@/lib/currency";
import { site } from "@/data/site";

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    closeCartDrawer,
    removeFromCart,
    updateQuantity,
  } = useCommerce();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const threshold = site.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);

  useEffect(() => {
    if (isCartDrawerOpen) {
      closeBtnRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isCartDrawerOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isCartDrawerOpen) closeCartDrawer();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCartDrawerOpen, closeCartDrawer]);

  if (!isCartDrawerOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={closeCartDrawer}
        aria-hidden
      />
      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E5E2]">
          <h2 className="font-bold text-[#1A1A1A] flex items-center gap-2">
            <ShoppingCart size={18} />
            Cart{" "}
            {cartCount > 0 && (
              <span className="text-xs bg-[#EF233C] text-white rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </h2>
          <button
            ref={closeBtnRef}
            onClick={closeCartDrawer}
            aria-label="Close cart"
            className="p-1.5 rounded hover:bg-[#F5F5F3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Shipping progress */}
        {cartCount > 0 && (
          <div className="px-4 pt-3 pb-2">
            <div className="text-xs text-[#686868] mb-1.5">
              {remaining > 0
                ? `Add ${formatPrice(remaining)} more for free shipping`
                : "You qualify for free shipping!"}
            </div>
            <div className="w-full h-1.5 bg-[#E5E5E2] rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center gap-3">
              <ShoppingCart size={40} className="text-[#E5E5E2]" />
              <p className="text-[#686868] text-sm">Your cart is empty.</p>
              <button
                onClick={closeCartDrawer}
                className="text-sm font-semibold text-[#EF233C] hover:underline focus:outline-none focus-visible:underline"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            cart.items.map((item, idx) => {
              const key = `${item.productId}-${idx}`;
              return (
                <div key={key} className="flex gap-3 py-2 border-b border-[#E5E5E2] last:border-0">
                  <div className="w-16 h-16 bg-[#F5F5F3] rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCartDrawer}
                      className="text-sm font-semibold text-[#1A1A1A] hover:text-[#EF233C] line-clamp-2 leading-snug focus:outline-none focus-visible:underline"
                    >
                      {item.name}
                    </Link>
                    {item.selectedVariants &&
                      Object.entries(item.selectedVariants).map(([k, v]) => (
                        <p key={k} className="text-xs text-[#686868]">
                          {k}: {v}
                        </p>
                      ))}
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-6 h-6 rounded border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C]"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-6 h-6 rounded border border-[#E5E5E2] flex items-center justify-center hover:bg-[#F5F5F3] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C]"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="text-[#686868] hover:text-[#EF233C] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF233C] rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-[#E5E5E2] px-4 py-4 space-y-3">
            <div className="flex justify-between text-sm font-bold">
              <span>Subtotal</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            <Link
              href="/cart"
              onClick={closeCartDrawer}
              className="block w-full text-center bg-[#EF233C] text-white font-bold py-3 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-2"
            >
              View cart & checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
