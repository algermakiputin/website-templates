import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/commerce";
import ProductCard from "@/components/product/ProductCard";

interface EditorialProductSectionProps {
  title: string;
  viewAllHref: string;
  campaignImage: string;
  campaignAlt: string;
  campaignLabel: string;
  campaignHref: string;
  products: Product[];
  reverse?: boolean;
}

export default function EditorialProductSection({
  title,
  viewAllHref,
  campaignImage,
  campaignAlt,
  campaignLabel,
  campaignHref,
  products,
  reverse = false,
}: EditorialProductSectionProps) {
  return (
    <section
      className="max-w-[1280px] mx-auto px-4 py-12 md:py-16"
      aria-labelledby={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
    >
      {/* Section header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2
            id={`section-${title.replace(/\s+/g, "-").toLowerCase()}`}
            className="text-xl sm:text-2xl font-bold text-[#121212] tracking-tight"
          >
            {title}
          </h2>
          <div className="mt-1.5 w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
        </div>
        <Link
          href={viewAllHref}
          className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#6F6F6F] hover:text-[#121212] transition-colors duration-150"
        >
          View all
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* Asymmetric grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6`}
      >
        {/* Campaign tile — large */}
        <div className={`relative ${reverse ? "md:order-last" : ""}`}>
          <Link
            href={campaignHref}
            className="group relative block aspect-[3/4] md:aspect-auto md:h-full min-h-[360px] overflow-hidden rounded-sm bg-[#F1F1EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E43D3D] focus-visible:ring-offset-2"
          >
            <Image
              src={campaignImage}
              alt={campaignAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(18,18,18,0.68) 0%, rgba(18,18,18,0) 50%)",
              }}
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white font-bold text-xl sm:text-2xl leading-snug mb-3">
                {campaignLabel}
              </h3>
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-white/60 text-white text-xs font-semibold tracking-wide rounded-sm group-hover:bg-white group-hover:text-[#121212] transition-colors duration-150">
                Shop now
                <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        </div>

        {/* Product cards — 2–3 products */}
        <div className={`grid grid-cols-2 gap-4 content-start ${reverse ? "md:order-first" : ""}`}>
          {products.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
