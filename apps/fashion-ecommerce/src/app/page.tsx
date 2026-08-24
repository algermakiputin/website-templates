import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import CategoryLinks from "@/components/home/CategoryLinks";
import CategoryTiles from "@/components/home/CategoryTiles";
import EditorialProductSection from "@/components/home/EditorialProductSection";
import ProductTabs from "@/components/home/ProductTabs";
import JournalSection from "@/components/home/JournalSection";
import NewsletterForm from "@/components/home/NewsletterForm";
import { products, newArrivals, bestSellers, essentials } from "@/data/products";
import { journalPosts, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

const menProducts = products.filter((p) => p.audience === "men").slice(0, 4);
const womenProducts = products.filter((p) => p.audience === "women").slice(0, 4);

const productTabs = [
  { id: "new-arrivals", label: "New Arrivals", products: newArrivals },
  { id: "best-sellers", label: "Best Sellers", products: bestSellers },
  { id: "essentials", label: "Essentials", products: essentials },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryLinks />
      <CategoryTiles />

      {/* Men's Edit */}
      <EditorialProductSection
        title="The Men's Edit"
        viewAllHref="/shop?audience=men"
        campaignImage="/images/campaigns/men-campaign.jpg"
        campaignAlt="A man wearing a cropped utility jacket and relaxed pleated trousers"
        campaignLabel="For Men"
        campaignHref="/shop?audience=men"
        products={menProducts}
      />

      {/* Divider */}
      <div className="max-w-[1280px] mx-auto px-4">
        <hr className="border-[#E0DDD8]" />
      </div>

      {/* Women's Edit */}
      <EditorialProductSection
        title="The Women's Edit"
        viewAllHref="/shop?audience=women"
        campaignImage="/images/campaigns/women-campaign.jpg"
        campaignAlt="A woman wearing a relaxed linen blazer and wide-leg trousers"
        campaignLabel="For Women"
        campaignHref="/shop?audience=women"
        products={womenProducts}
        reverse
      />

      <ProductTabs tabs={productTabs} />
      <JournalSection posts={journalPosts} />
      <NewsletterForm />
    </>
  );
}
