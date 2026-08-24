"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@/types/commerce";

export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="aspect-square bg-[#F5F5F3] rounded-lg overflow-hidden">
        <Image
          src={images[active].src}
          alt={images[active].alt}
          width={images[active].width}
          height={images[active].height}
          className="w-full h-full object-contain"
          priority
        />
      </div>
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}: ${img.alt}`}
              aria-pressed={active === i}
              className={`w-16 h-16 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] ${
                active === i ? "border-[#EF233C]" : "border-[#E5E5E2] hover:border-[#EF233C]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
