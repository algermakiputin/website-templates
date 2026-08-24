import type { Metadata } from "next";
import WishlistClient from "./WishlistClient";

export const metadata: Metadata = {
  title: "Wishlist — MARTIVA",
  description: "Your saved products on MARTIVA.",
};

export default function WishlistPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-[#1A1A1A]">Wishlist</h1>
        <p className="text-sm text-[#686868] mt-1">Products you&apos;ve saved for later.</p>
      </div>
      <WishlistClient />
    </div>
  );
}
