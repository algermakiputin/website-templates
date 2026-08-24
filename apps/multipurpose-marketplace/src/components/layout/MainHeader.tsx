"use client";

import Link from "next/link";
import { ShoppingCart, Heart, Menu } from "lucide-react";
import { useCommerce } from "@/context/commerce-context";
import { formatPrice } from "@/lib/currency";
import SearchBox from "./SearchBox";

interface MainHeaderProps {
  onMenuOpen: () => void;
}

export default function MainHeader({ onMenuOpen }: MainHeaderProps) {
  const { cartCount, cartSubtotal, openCartDrawer, wishlistCount } = useCommerce();

  return (
    <header className="bg-[#191919] text-white sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
        {/* Mobile menu */}
        <button
          onClick={onMenuOpen}
          className="lg:hidden p-2 -ml-2 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Open departments menu"
        >
          <Menu size={22} />
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] rounded"
          aria-label="MARTIVA — go to homepage"
        >
          <span className="text-xl font-black tracking-tight">
            <span className="text-[#EF233C]">MAR</span>TIVA
          </span>
        </Link>

        {/* Search */}
        <div className="flex-1 hidden sm:block">
          <SearchBox />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 ml-auto sm:ml-0">
          <Link
            href="/wishlist"
            className="relative p-2 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <Heart size={22} />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-[#EF233C] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount > 9 ? "9+" : wishlistCount}
              </span>
            )}
          </Link>

          <button
            onClick={openCartDrawer}
            className="relative flex items-center gap-2 p-2 pr-3 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
            aria-label={`Cart — ${cartCount} items, subtotal ${formatPrice(cartSubtotal)}`}
          >
            <div className="relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#EF233C] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </div>
            {cartCount > 0 && (
              <span className="hidden md:block text-xs font-semibold">
                {formatPrice(cartSubtotal)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="sm:hidden px-4 pb-3">
        <SearchBox />
      </div>
    </header>
  );
}
