/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { galleryItems } from "@/data/site";

interface GalleryCarouselProps {
  compact?: boolean;
}

export default function GalleryCarousel({ compact = false }: GalleryCarouselProps) {
  const items = galleryItems;
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (compact) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [compact, prev, next]);

  if (compact) {
    return (
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#17212B]">
        <img
          src={items[current].src}
          alt={items[current].alt}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Caption */}
        <p className="absolute bottom-10 left-3 right-3 text-white text-xs font-medium line-clamp-2">
          {items[current].alt}
        </p>

        {/* Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="text-white/60 text-xs">
            {current + 1} / {items.length}
          </span>
          <div className="flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous image"
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-[#28C978] hover:text-[#17212B] flex items-center justify-center transition-all duration-150"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-[#28C978] hover:text-[#17212B] flex items-center justify-center transition-all duration-150"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" aria-label="Resort gallery">
      {/* Main image */}
      <div className="relative overflow-hidden rounded-2xl aspect-video bg-[#17212B]">
        <img
          src={items[current].src}
          alt={items[current].alt}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Prev/Next overlay buttons */}
        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-[#28C978] hover:text-[#17212B] flex items-center justify-center text-white transition-all duration-150"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-[#28C978] hover:text-[#17212B] flex items-center justify-center text-white transition-all duration-150"
        >
          <ChevronRight size={18} />
        </button>

        {/* Caption + counter */}
        <div className="absolute bottom-0 left-0 right-0 px-5 py-4">
          <p className="text-white font-medium text-sm">{items[current].alt}</p>
          <p className="text-white/50 text-xs mt-0.5">{current + 1} of {items.length}</p>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-3 grid grid-cols-6 gap-2">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`View image: ${item.alt}`}
            aria-current={i === current ? "true" : undefined}
            className={`overflow-hidden rounded-lg aspect-square transition-all duration-150 ${
              i === current
                ? "ring-2 ring-[#28C978] ring-offset-2 ring-offset-[#FCFCFA]"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <img src={item.src} alt="" aria-hidden="true" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
