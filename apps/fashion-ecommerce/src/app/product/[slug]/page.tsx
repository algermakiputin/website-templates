import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";
import { siteConfig } from "@/data/site";
import { formatPrice } from "@/lib/currency";
import ProductDetailClient from "./ProductDetailClient";
import ProductGrid from "@/components/product/ProductGrid";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} — ${siteConfig.name}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images[0]
        ? [{ url: product.images[0], alt: product.name }]
        : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "PHP",
      availability:
        product.inventory === "in_stock" || product.inventory === "low_stock"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="max-w-[1280px] mx-auto px-4 py-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-[#6F6F6F]">
            <li>
              <Link href="/" className="hover:text-[#121212] transition-colors duration-150">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={12} />
            </li>
            <li>
              <Link
                href="/shop"
                className="hover:text-[#121212] transition-colors duration-150"
              >
                Shop
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={12} />
            </li>
            <li>
              <Link
                href={`/shop?category=${product.category}`}
                className="hover:text-[#121212] transition-colors duration-150 capitalize"
              >
                {product.category}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={12} />
            </li>
            <li className="text-[#121212] font-medium" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <ProductDetailClient product={product} formattedPrice={formatPrice(product.price)} formattedOriginalPrice={product.originalPrice ? formatPrice(product.originalPrice) : undefined} />

        {/* Related products */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-16 pt-10 border-t border-[#E0DDD8]"
          >
            <div className="mb-6">
              <h2
                id="related-heading"
                className="text-xl font-bold text-[#121212] tracking-tight"
              >
                You might also like
              </h2>
              <div className="mt-1.5 w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
            </div>
            <ProductGrid products={related} columns={4} />
          </section>
        )}
      </div>
    </>
  );
}
