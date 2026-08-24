import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { products } from "@/data/products";
import ShopClient from "@/app/shop/ShopClient";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — MARTIVA`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const catProducts = getProductsByCategory(slug);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex items-center gap-1 text-xs text-[#686868]">
          <li>
            <Link href="/" className="hover:text-[#EF233C] focus:outline-none focus-visible:underline">
              Home
            </Link>
          </li>
          <li aria-hidden><ChevronRight size={12} /></li>
          <li>
            <Link href="/shop" className="hover:text-[#EF233C] focus:outline-none focus-visible:underline">
              Shop
            </Link>
          </li>
          <li aria-hidden><ChevronRight size={12} /></li>
          <li aria-current="page" className="text-[#1A1A1A] font-semibold">
            {cat.name}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[#1A1A1A]">{cat.name}</h1>
        <p className="text-sm text-[#686868] mt-1">{cat.description}</p>
      </div>

      {/* Products with pre-filtered category */}
      <ShopClient allProducts={catProducts.length ? catProducts : products} initialCategory={slug} />
    </div>
  );
}
