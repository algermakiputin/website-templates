import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { Camera, Target, Layout, Mail } from "lucide-react";
import { SERVICES } from "@/data/site-content";

const ICON_MAP: Record<string, React.ElementType> = {
  Camera,
  Target,
  Layout,
  Mail,
};

function ServiceCard({
  item,
}: {
  item: (typeof SERVICES.items)[0];
}) {
  const Icon = ICON_MAP[item.icon] ?? Camera;

  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <div
        className="w-12 h-12 rounded-full border border-[#F5921E] flex items-center justify-center flex-shrink-0"
        aria-hidden="true"
      >
        <Icon size={20} className="text-[#F5921E]" strokeWidth={1.5} />
      </div>
      <div>
        <h3 className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-white mb-2">
          {item.title}
        </h3>
        <p className="text-[#999] text-sm leading-relaxed font-[family-name:var(--font-lato)]">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative"
      aria-labelledby="services-heading"
    >
      {/* Full-bleed grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left column — white intro panel */}
        <div className="bg-white py-20 md:py-28 px-8 md:px-12 lg:px-16 xl:px-20 flex items-center">
          <div className="max-w-sm">
            <p className="section-label mb-1">{SERVICES.label}</p>
            <h2
              id="services-heading"
              className="section-heading text-[#1A1A1A] mb-4"
            >
              {SERVICES.heading}
            </h2>
            <div className="accent-line mb-6" />
            <p className="body-text mb-4 font-[family-name:var(--font-lato)]">
              {SERVICES.description}
            </p>
            <p className="body-text mb-8 font-[family-name:var(--font-lato)]">
              {SERVICES.secondaryDescription}
            </p>
            <Button label={SERVICES.ctaLabel} href={SERVICES.ctaHref} variant="orange" />
          </div>
        </div>

        {/* Right column — background image + overlapping services panel */}
        <div className="relative min-h-[480px] md:min-h-[600px]">
          {/* Background photo */}
          <div className="absolute inset-0">
            <PlaceholderImage
              src={SERVICES.backgroundImage.src}
              alt={SERVICES.backgroundImage.alt}
              fill
              objectFit="cover"
              placeholderLabel="Services background image"
            />
            <div className="absolute inset-0 bg-[#1A1A1A]/70" />
          </div>

          {/* Dark services panel — overlaps photo */}
          <div className="relative z-10 h-full flex items-center justify-center p-6 md:p-10">
            <div className="bg-[#111111]/90 backdrop-blur-sm w-full max-w-md shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-x divide-y divide-white/10">
                {SERVICES.items.map((item, i) => (
                  <div
                    key={item.title}
                    className={`${
                      i === 0 ? "border-t border-l border-white/10" :
                      i === 1 ? "border-t border-white/10" :
                      i === 2 ? "border-l border-white/10" : ""
                    }`}
                  >
                    <ServiceCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
