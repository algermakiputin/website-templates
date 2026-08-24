import type { Metadata } from "next";
import CartPageClient from "./CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart — MARTIVA",
  description: "Review your cart and proceed to checkout.",
};

export default function CartPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-black text-[#1A1A1A] mb-8">Shopping Cart</h1>
      <CartPageClient />
    </div>
  );
}
