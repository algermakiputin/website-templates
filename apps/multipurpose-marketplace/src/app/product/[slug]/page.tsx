import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";
import { categories } from "@/data/categories";
import { formatPrice, discountPercent } from "@/lib/currency";
import StarRating from "@/components/ui/StarRating";
import Badge from "@/components/ui/Badge";
import ProductGallery from "@/components/product/ProductGallery";
import AddToCartForm from "@/components/product/AddToCartForm";
import ProductCard from "@/components/product/ProductCard";
import { notFound } from "next/navigation";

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
    title: `${product.name} — MARTIVA`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const cat = categories.find((c) => c.id === product.category);
  const related = getRelatedProducts(product, 4);
  const discount = product.originalPrice
    ? discountPercent(product.originalPrice, product.price)
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.id,
    brand: { "@type": "Brand", name: "MARTIVA" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "PHP",
      availability:
        product.inventory === "in_stock"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-xs text-[#686868] flex-wrap">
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
            {cat && (
              <>
                <li aria-hidden><ChevronRight size={12} /></li>
                <li>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-[#EF233C] focus:outline-none focus-visible:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden><ChevronRight size={12} /></li>
            <li aria-current="page" className="text-[#1A1A1A] font-semibold truncate max-w-[200px]">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Main product layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Gallery */}
          <ProductGallery images={product.images} />

          {/* Info */}
          <div className="flex flex-col gap-4">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {product.badge && <Badge badge={product.badge} />}
              <span className="text-xs font-semibold text-[#686868] uppercase tracking-widest">
                {cat?.name ?? product.category}
              </span>
            </div>

            <h1 className="text-2xl font-black text-[#1A1A1A] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size={16} />
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-[#EF233C]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-[#686868] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-sm font-bold text-white bg-[#EF233C] px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#686868] leading-relaxed">
              {product.shortDescription}
            </p>

            <hr className="border-[#E5E5E2]" />

            <AddToCartForm product={product} />

            {/* Delivery info */}
            <div className="bg-[#F5F5F3] rounded-lg p-4 space-y-2.5">
              {[
                { Icon: Truck, text: "Free delivery on orders over ₱2,500." },
                { Icon: RotateCcw, text: "30-day returns on unused items." },
                { Icon: ShieldCheck, text: "This template does not process payments. Connect a commerce platform for real checkout." },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5 text-xs text-[#686868]">
                  <Icon size={14} className="text-[#EF233C] flex-shrink-0 mt-0.5" aria-hidden />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description + Specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h2 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A] mb-4">
              Product description
            </h2>
            <p className="text-sm text-[#686868] leading-relaxed">{product.fullDescription}</p>
          </div>
          {product.specifications && (
            <div>
              <h2 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A] mb-4">
                Specifications
              </h2>
              <dl className="text-sm divide-y divide-[#E5E5E2]">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex py-2 gap-4">
                    <dt className="w-40 flex-shrink-0 font-semibold text-[#1A1A1A]">{key}</dt>
                    <dd className="text-[#686868]">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading">
            <h2
              id="related-heading"
              className="text-base font-black uppercase tracking-wide text-[#1A1A1A] mb-5"
            >
              You might also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
