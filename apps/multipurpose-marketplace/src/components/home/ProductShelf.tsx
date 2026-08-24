"use client";

import { useState } from "react";
import type { Product } from "@/types/commerce";
import ProductCard from "@/components/product/ProductCard";

interface Tab {
  label: string;
  key: string;
}

interface ProductShelfProps {
  title: string;
  products: Product[];
  tabs?: Tab[];
}

export default function ProductShelf({ title, products, tabs }: ProductShelfProps) {
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.key ?? "all");

  const displayed =
    !tabs || activeTab === "all"
      ? products
      : products.filter(
          (p) =>
            p.category === activeTab ||
            p.subcategory === activeTab ||
            p.tags.includes(activeTab)
        );

  return (
    <section aria-labelledby={`shelf-${title.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        <h2
          id={`shelf-${title.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-base font-black text-[#1A1A1A] uppercase tracking-wide"
        >
          {title}
        </h2>
        {tabs && (
          <div role="tablist" aria-label={`${title} categories`} className="flex gap-1 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] ${
                  activeTab === tab.key
                    ? "bg-[#EF233C] text-white"
                    : "bg-white border border-[#E5E5E2] text-[#686868] hover:border-[#EF233C] hover:text-[#EF233C]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {displayed.length === 0 ? (
        <p className="text-sm text-[#686868] py-4">No products found.</p>
      ) : (
        <div
          role={tabs ? "tabpanel" : undefined}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {displayed.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
