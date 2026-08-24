import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "./ShopClient";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Shop — ${siteConfig.name}`,
  description:
    "Browse the full NORTH / LOOM collection. Filter by category, audience, and price.",
};

function ShopFallback() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <div className="h-8 w-24 bg-[#F1F1EF] rounded-sm animate-pulse" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[3/4] bg-[#F1F1EF] rounded-sm animate-pulse" />
            <div className="h-4 bg-[#F1F1EF] rounded-sm animate-pulse" />
            <div className="h-4 w-2/3 bg-[#F1F1EF] rounded-sm animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopClient />
    </Suspense>
  );
}
