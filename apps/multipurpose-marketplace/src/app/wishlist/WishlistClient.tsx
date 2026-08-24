"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { useCommerce } from "@/context/commerce-context";
import { formatPrice, discountPercent } from "@/lib/currency";
import StarRating from "@/components/ui/StarRating";

export default function WishlistClient() {
  const { wishlist, removeFromWishlist } = useCommerce();

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-5">
        <Heart size={56} className="text-[#E5E5E2]" />
        <h2 className="text-xl font-black text-[#1A1A1A]">Your wishlist is empty</h2>
        <p className="text-[#686868] text-sm">Save items you love and come back to them later.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[#EF233C] text-white font-bold px-6 py-3 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
        >
          Start shopping
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {wishlist.map((item) => {
        const discount = item.originalPrice
          ? discountPercent(item.originalPrice, item.price)
          : null;

        return (
          <article
            key={item.productId}
            className="bg-white border border-[#E5E5E2] rounded-lg overflow-hidden flex flex-col"
          >
            <div className="relative bg-[#F5F5F3] aspect-square overflow-hidden">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                className="w-full h-full object-cover"
              />
              {discount && (
                <span className="absolute top-2 right-2 bg-[#EF233C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  -{discount}%
                </span>
              )}
            </div>
            <div className="flex flex-col flex-1 p-4 gap-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#EF233C]">
                {item.category.replace("-", " ")}
              </p>
              <Link
                href={`/product/${item.slug}`}
                className="text-sm font-semibold text-[#1A1A1A] hover:text-[#EF233C] line-clamp-2 focus:outline-none focus-visible:underline"
              >
                {item.name}
              </Link>
              <StarRating rating={item.rating} reviewCount={item.reviewCount} size={12} />
              <div className="flex items-baseline gap-2 mt-auto pt-2">
                <span className="font-bold text-[#1A1A1A]">{formatPrice(item.price)}</span>
                {item.originalPrice && (
                  <span className="text-xs text-[#686868] line-through">
                    {formatPrice(item.originalPrice)}
                  </span>
                )}
              </div>
              <div className="flex gap-2 mt-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold bg-[#EF233C] text-white py-2 rounded-md hover:bg-[#c9122a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
                >
                  <ShoppingCart size={13} />
                  View product
                </Link>
                <button
                  onClick={() => removeFromWishlist(item.productId)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="p-2 border border-[#E5E5E2] rounded-md text-[#686868] hover:text-[#EF233C] hover:border-[#EF233C] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C]"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
