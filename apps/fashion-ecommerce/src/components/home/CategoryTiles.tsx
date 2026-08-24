import Link from "next/link";
import Image from "next/image";

const tiles = [
  {
    title: "Clothing",
    image: "/images/categories/clothing.jpg",
    href: "/shop?category=clothing",
    alt: "A selection of considered everyday garments on a clothing rack",
  },
  {
    title: "Footwear",
    image: "/images/categories/footwear.jpg",
    href: "/shop?category=footwear",
    alt: "Clean, minimal sneakers and loafers for everyday wear",
  },
  {
    title: "Bags",
    image: "/images/categories/bags.jpg",
    href: "/shop?category=bags",
    alt: "Structured leather totes and canvas bags",
  },
];

export default function CategoryTiles() {
  return (
    <section
      aria-labelledby="category-tiles-heading"
      className="max-w-[1280px] mx-auto px-4 py-12 md:py-16"
    >
      <h2 id="category-tiles-heading" className="sr-only">
        Shop by category
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {tiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-[#F1F1EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E43D3D] focus-visible:ring-offset-2"
          >
            <Image
              src={tile.image}
              alt={tile.alt}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(18,18,18,0.72) 0%, rgba(18,18,18,0) 55%)",
              }}
              aria-hidden="true"
            />
            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-white font-semibold text-lg tracking-wide mb-2">
                {tile.title}
              </h3>
              <span className="inline-flex items-center text-xs text-white/80 font-medium tracking-wider uppercase border-b border-white/40 pb-px group-hover:border-white transition-colors duration-150">
                Shop category
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
