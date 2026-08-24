import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { CREATIVE_WORK } from "@/data/site-content";

/**
 * Asymmetrical gallery — matches the reference layout:
 * - Large image on top (wider, landscape)
 * - Two smaller images below, offset to create visual tension
 */
function AsymmetricGallery({
  images,
}: {
  images: (typeof CREATIVE_WORK.images);
}) {
  const [img1, img2, img3] = images;

  return (
    <div className="relative w-full" aria-label="Portfolio gallery">
      {/* Top large image — full width, landscape crop */}
      <div className="relative w-full overflow-hidden rounded-sm shadow-lg"
        style={{ aspectRatio: "16/9" }}>
        <PlaceholderImage
          src={img1.src}
          alt={img1.alt}
          fill
          objectFit="cover"
          placeholderLabel="Portfolio work 1"
          className="hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Bottom row: two images with offset */}
      <div className="mt-3 flex gap-3 items-start">
        {/* Left bottom image — portrait, aligned top */}
        <div
          className="relative overflow-hidden rounded-sm shadow-md flex-1"
          style={{ aspectRatio: "3/4" }}
        >
          <PlaceholderImage
            src={img2.src}
            alt={img2.alt}
            fill
            objectFit="cover"
            placeholderLabel="Portfolio work 2"
            className="hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right bottom image — landscape, pushed down slightly */}
        <div
          className="relative overflow-hidden rounded-sm shadow-md flex-[1.6] md:mt-10"
          style={{ aspectRatio: "4/3" }}
        >
          <PlaceholderImage
            src={img3.src}
            alt={img3.alt}
            fill
            objectFit="cover"
            placeholderLabel="Portfolio work 3"
            className="hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
}

export default function CreativeWork() {
  return (
    <section
      id="work"
      className="bg-white py-20 md:py-28"
      aria-labelledby="creative-work-heading"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <div>
            <p className="section-label mb-1">{CREATIVE_WORK.label}</p>
            <h2
              id="creative-work-heading"
              className="section-heading text-[#1A1A1A] mb-4 whitespace-pre-line"
            >
              {CREATIVE_WORK.heading}
            </h2>
            <div className="accent-line mb-6" />
            <p className="body-text max-w-xs mb-4 font-[family-name:var(--font-lato)]">
              {CREATIVE_WORK.description}
            </p>
            <p className="body-text max-w-xs mb-8 font-[family-name:var(--font-lato)]">
              {CREATIVE_WORK.secondaryDescription}
            </p>
            <Button
              label={CREATIVE_WORK.ctaLabel}
              href={CREATIVE_WORK.ctaHref}
              variant="orange"
            />
          </div>

          {/* Right: gallery */}
          <div>
            <AsymmetricGallery images={CREATIVE_WORK.images} />
          </div>
        </div>
      </div>
    </section>
  );
}
