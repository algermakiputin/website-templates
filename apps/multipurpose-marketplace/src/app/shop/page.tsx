import type { Metadata } from "next";
import { products } from "@/data/products";
import ShopClient from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop All Products — MARTIVA",
  description:
    "Browse the full MARTIVA catalogue. Filter by department, price, availability and rating.",
};

export default function ShopPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[#1A1A1A]">All Products</h1>
        <p className="text-sm text-[#686868] mt-1">
          {products.length} products across 7 departments
        </p>
      </div>
      <ShopClient allProducts={products} />
    </div>
  );
}
