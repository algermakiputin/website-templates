"use client";

import { useState, useId } from "react";
import { Product } from "@/types/commerce";
import ProductCard from "@/components/product/ProductCard";

interface Tab {
  id: string;
  label: string;
  products: Product[];
}

interface ProductTabsProps {
  tabs: Tab[];
}

export default function ProductTabs({ tabs }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "");
  const uid = useId();
  const tablistId = `tablist-${uid}`;

  const active = tabs.find((t) => t.id === activeTab);

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (e.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") nextIndex = 0;
    if (e.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      const btn = document.querySelector<HTMLButtonElement>(
        `[data-tab-index="${nextIndex}"]`
      );
      btn?.focus();
    }
  };

  return (
    <section
      aria-labelledby="product-tabs-heading"
      className="bg-[#F1F1EF] py-12 md:py-16"
    >
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="mb-8">
          <h2
            id="product-tabs-heading"
            className="text-xl sm:text-2xl font-bold text-[#121212] tracking-tight mb-1.5"
          >
            The Collection
          </h2>
          <div className="w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
        </div>

        {/* Tab list */}
        <div
          role="tablist"
          id={tablistId}
          aria-label="Product collections"
          className="flex gap-0 border-b border-[#E0DDD8] mb-8"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${uid}-${tab.id}`}
              aria-controls={`panel-${uid}-${tab.id}`}
              aria-selected={activeTab === tab.id}
              tabIndex={activeTab === tab.id ? 0 : -1}
              data-tab-index={i}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`px-5 py-3 text-sm font-semibold tracking-wide transition-colors duration-150 border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "border-[#121212] text-[#121212]"
                  : "border-transparent text-[#6F6F6F] hover:text-[#3C3C3C]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab panels */}
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${uid}-${tab.id}`}
            aria-labelledby={`tab-${uid}-${tab.id}`}
            hidden={activeTab !== tab.id}
          >
            {active?.id === tab.id && (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
                {tab.products.slice(0, 8).map((product, i) => (
                  <ProductCard key={product.id} product={product} priority={i < 2} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
