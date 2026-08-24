import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { TESTIMONIALS } from "@/data/site-content";

/** Large decorative quote mark */
function QuoteMark({ size = "md", className = "" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const sizeClass = size === "lg" ? "text-6xl md:text-8xl" : size === "md" ? "text-4xl" : "text-2xl";
  return (
    <span
      className={`font-[family-name:var(--font-oswald)] font-bold leading-none select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      &ldquo;
    </span>
  );
}

function TestimonialListItem({
  item,
}: {
  item: (typeof TESTIMONIALS.list)[0];
}) {
  return (
    <article className="pb-6 mb-6 border-b border-white/10 last:border-0 last:pb-0 last:mb-0">
      <QuoteMark size="md" className="text-[#F5921E] block mb-3" />
      <blockquote>
        <p className="text-[#ccc] text-sm leading-relaxed font-[family-name:var(--font-lato)] mb-4 italic">
          {item.quote}
        </p>
        <footer>
          <p className="font-[family-name:var(--font-oswald)] text-xs font-semibold uppercase tracking-wider text-white">
            {item.author}
          </p>
          <p className="text-[#F5921E] text-xs tracking-wider font-[family-name:var(--font-lato)]">
            {item.role}
          </p>
        </footer>
      </blockquote>
    </article>
  );
}

export default function Testimonials() {
  const { featured, list } = TESTIMONIALS;

  return (
    <section
      className="bg-[#1A1A1A]"
      aria-labelledby="testimonials-heading"
    >
      <h2 id="testimonials-heading" className="sr-only">
        Client Testimonials
      </h2>

      {/* Three-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] min-h-[520px]">

        {/* Left — testimonial list */}
        <div className="py-16 md:py-20 px-8 md:px-12 lg:px-16 md:border-r border-white/10 flex flex-col justify-center">
          <div className="mb-8">
            <p className="section-label mb-1">Our</p>
            <h3 className="section-heading text-white leading-none">
              Client Say
            </h3>
          </div>
          <div>
            {list.map((item) => (
              <TestimonialListItem key={item.author} item={item} />
            ))}
          </div>
        </div>

        {/* Center — portrait (only on md+) */}
        <div
          className="hidden md:block relative"
          style={{ width: "clamp(180px, 22vw, 300px)" }}
        >
          <PlaceholderImage
            src={featured.image.src}
            alt={featured.image.alt}
            fill
            objectFit="cover"
            placeholderLabel="Featured client portrait"
          />
          {/* Top/bottom dark fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/30 via-transparent to-[#1A1A1A]/30 pointer-events-none" />
        </div>

        {/* Right — featured testimonial */}
        <div className="bg-white py-16 md:py-20 px-8 md:px-12 lg:px-16 flex flex-col justify-center md:border-l border-[#f0f0f0] border-t md:border-t-0">
          <QuoteMark size="lg" className="text-[#F5921E] block mb-4" />
          <blockquote className="mb-8">
            <p className="font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#444] italic mb-6">
              {featured.quote}
            </p>
            <footer className="flex items-center gap-3">
              {/* Avatar visible only on mobile where the center portrait is hidden */}
              <div className="md:hidden relative w-10 h-10 rounded-full bg-[#e0e0e0] overflow-hidden flex-shrink-0">
                <PlaceholderImage
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  objectFit="cover"
                  placeholderLabel={featured.author}
                />
              </div>
              <div>
                <p className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  {featured.author}
                </p>
                <p className="text-[#F5921E] text-xs tracking-wider font-[family-name:var(--font-lato)]">
                  {featured.role}
                </p>
              </div>
            </footer>
          </blockquote>

          {/* Orange dot indicators */}
          <div className="flex items-center gap-2" aria-label="Testimonial navigation">
            <span className="w-3 h-3 rounded-full bg-[#F5921E]" />
            <span className="w-2 h-2 rounded-full bg-[#F5921E]/40" />
            <span className="w-2 h-2 rounded-full bg-[#F5921E]/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
