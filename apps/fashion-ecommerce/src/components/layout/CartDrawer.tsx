"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/currency";
import { siteConfig } from "@/data/site";

export default function CartDrawer() {
  const { state, removeItem, updateQuantity, subtotal, itemCount, isDrawerOpen, closeDrawer } =
    useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isDrawerOpen, closeDrawer]);

  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const progress = Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={drawerRef}
        className="absolute top-0 right-0 bottom-0 w-full sm:w-[420px] bg-[#FAF9F7] flex flex-col shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-[#E0DDD8] flex-shrink-0">
          <h2 className="font-semibold text-[#121212] tracking-wide">
            Your Bag{" "}
            {itemCount > 0 && (
              <span className="text-[#6F6F6F] font-normal">({itemCount})</span>
            )}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={closeDrawer}
            aria-label="Close cart"
            className="p-2 text-[#121212] hover:text-[#E43D3D] transition-colors duration-150 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping progress */}
        {itemCount > 0 && (
          <div className="px-5 py-3 bg-[#F1F1EF] border-b border-[#E0DDD8] flex-shrink-0">
            <div className="flex justify-between items-center mb-1.5">
              <p className="text-xs text-[#3C3C3C]">
                {remaining > 0
                  ? `${formatPrice(remaining)} away from free shipping`
                  : "You've unlocked free shipping!"}
              </p>
            </div>
            <div className="h-1 bg-[#E0DDD8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E43D3D] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Free shipping progress"
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <ShoppingBag size={40} className="text-[#E0DDD8]" />
              <p className="text-[#6F6F6F] text-sm">Your bag is empty.</p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="text-sm font-medium text-[#121212] underline underline-offset-2 hover:text-[#E43D3D] transition-colors duration-150"
              >
                Browse the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E0DDD8]" aria-label="Cart items">
              {state.items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-4 p-5"
                >
                  <div className="flex-shrink-0 w-20 h-24 bg-[#F1F1EF] rounded-sm overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={80}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/product/${item.product.slug}/`}
                        onClick={closeDrawer}
                        className="text-sm font-medium text-[#121212] leading-tight hover:text-[#E43D3D] transition-colors duration-150 line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() =>
                          removeItem(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="flex-shrink-0 p-1 text-[#9E9E9E] hover:text-[#E43D3D] transition-colors duration-150"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="mt-1 text-xs text-[#6F6F6F] space-y-0.5">
                      {item.selectedSize && (
                        <p>Size: {item.selectedSize}</p>
                      )}
                      <p>Colour: {item.selectedColor}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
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
                          className="px-2 py-1.5 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[32px] min-w-[32px] flex items-center justify-center"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-medium text-[#121212] min-w-[2rem] text-center">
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
                          className="px-2 py-1.5 text-[#121212] hover:bg-[#F1F1EF] transition-colors duration-150 min-h-[32px] min-w-[32px] flex items-center justify-center"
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
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-[#E0DDD8] p-5 space-y-4 flex-shrink-0">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#6F6F6F]">Subtotal</span>
              <span className="font-semibold text-[#121212]">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-[#9E9E9E]">
              Shipping and taxes calculated at checkout.
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#121212] text-white text-sm font-semibold tracking-wide hover:bg-[#2A2A2A] transition-colors duration-150 rounded-sm"
              >
                View Cart
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
