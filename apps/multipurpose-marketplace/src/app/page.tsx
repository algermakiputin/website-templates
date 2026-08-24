import CategorySidebar from "@/components/home/CategorySidebar";
import Hero from "@/components/home/Hero";
import BenefitsStrip from "@/components/home/BenefitsStrip";
import SidebarDeal from "@/components/home/SidebarDeal";
import NewsletterForm from "@/components/home/NewsletterForm";
import ShoppingAssistance from "@/components/home/ShoppingAssistance";
import ProductShelf from "@/components/home/ProductShelf";
import PromotionBanners from "@/components/home/PromotionBanners";
import WideBanner from "@/components/home/WideBanner";
import DepartmentDiscovery from "@/components/home/DepartmentDiscovery";
import { products } from "@/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MARTIVA — Everyday finds, one place.",
  description:
    "Shop electronics, home goods, fashion, health & beauty, sports gear, and more at MARTIVA — the Philippines' all-in-one marketplace.",
};

const newProducts = products.filter((p) => p.isNew || p.badge === "new");
const trendingProducts = products
  .slice()
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 8);
const featuredProducts = products.filter((p) => p.isFeatured);

const dealProduct = products.find((p) => p.id === "pulse-headphones")!;
const editorPickProduct = products.find((p) => p.id === "commuter-tote")!;

const shelfTabs = [
  { label: "All", key: "all" },
  { label: "Electronics", key: "electronics" },
  { label: "Home", key: "home-living" },
  { label: "Fashion", key: "fashion" },
  { label: "Beauty", key: "health-beauty" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero + Sidebar composition */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5">
        <div className="flex gap-5 items-start">
          {/* Sidebar (desktop only) */}
          <div className="hidden lg:block w-[240px] flex-shrink-0">
            <CategorySidebar />
          </div>
          {/* Hero */}
          <div className="flex-1 min-w-0 rounded-lg overflow-hidden">
            <Hero />
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mb-8">
        <BenefitsStrip />
      </div>

      {/* Main layout: sidebar + content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex gap-5 items-start">
          {/* Left sidebar column */}
          <aside className="hidden lg:flex flex-col gap-5 w-[240px] flex-shrink-0">
            <SidebarDeal product={dealProduct} title="Deal of the Week" />
            <SidebarDeal product={editorPickProduct} title="Editor's Pick" />
            <NewsletterForm />
            <ShoppingAssistance />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 flex flex-col gap-8">
            <ProductShelf
              title="New Arrivals"
              products={newProducts.length ? newProducts : products.slice(0, 8)}
              tabs={shelfTabs}
            />

            <PromotionBanners />

            <ProductShelf
              title="Trending Now"
              products={trendingProducts}
            />

            <WideBanner />

            <ProductShelf
              title="Featured Products"
              products={featuredProducts.length ? featuredProducts : products.slice(4, 12)}
            />

            <DepartmentDiscovery />
          </div>
        </div>

        {/* Mobile sidebar modules (below content on mobile) */}
        <div className="lg:hidden mt-8 flex flex-col gap-5 max-w-sm">
          <SidebarDeal product={dealProduct} title="Deal of the Week" />
          <NewsletterForm />
          <ShoppingAssistance />
        </div>
      </div>
    </>
  );
}
