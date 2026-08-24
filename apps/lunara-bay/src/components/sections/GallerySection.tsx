import GalleryCarousel from "@/components/ui/GalleryCarousel";

export default function GallerySection() {
  return (
    <section id="gallery" aria-label="Photo gallery" className="bg-[#F3F6F5] py-16 sm:py-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-[#28C978] text-xs font-semibold tracking-[0.14em] uppercase mb-2">
            Gallery
          </p>
          <h2 className="text-[#23384D] font-bold text-3xl sm:text-4xl">
            See Lunara Bay
          </h2>
          <p className="text-[#6b7a8a] text-sm mt-2 max-w-md">
            Use the arrow keys or click to browse the resort. Each image carries its own caption.
          </p>
        </div>
        <GalleryCarousel />
      </div>
    </section>
  );
}
