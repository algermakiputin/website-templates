"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { formatPrice, discountPercent } from "@/lib/currency";
import StarRating from "@/components/ui/StarRating";
import { useCommerce } from "@/context/commerce-context";
import type { Product } from "@/types/commerce";

interface SidebarDealProps {
  product: Product;
  title?: string;
}

export default function SidebarDeal({ product, title = "Deal of the Week" }: SidebarDealProps) {
  const { addToCart } = useCommerce();
  const img = product.images[0];
  const discount = product.originalPrice
    ? discountPercent(product.originalPrice, product.price)
    : null;
  const hasVariants = product.variants && product.variants.length > 0;

  return (
    <div className="bg-white border border-[#E5E5E2] rounded-lg overflow-hidden">
      <div className="bg-[#EF233C] text-white px-4 py-2.5 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest">{title}</span>
        {discount && (
          <span className="text-xs font-bold bg-white text-[#EF233C] px-2 py-0.5 rounded">
            -{discount}%
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-3">
        <Link href={`/product/${product.slug}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] rounded">
          <div className="aspect-square bg-[#F5F5F3] rounded-md overflow-hidden">
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-semibold text-[#1A1A1A] hover:text-[#EF233C] transition-colors line-clamp-2 focus:outline-none focus-visible:underline"
          >
            {product.name}
          </Link>
          <p className="text-xs text-[#686868] mt-1 line-clamp-2">{product.shortDescription}</p>
          <div className="mt-1.5">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-bold text-[#EF233C] text-base">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-[#686868] line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
        {hasVariants ? (
          <Link
            href={`/product/${product.slug}`}
            className="block text-center bg-[#EF233C] text-white text-xs font-bold py-2.5 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            See options
          </Link>
        ) : (
          <button
            onClick={() => addToCart({ productId: product.id, slug: product.slug, name: product.name, price: product.price, image: img, quantity: 1 })}
            className="flex items-center justify-center gap-2 bg-[#EF233C] text-white text-xs font-bold py-2.5 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
          >
            <ShoppingCart size={13} />
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
