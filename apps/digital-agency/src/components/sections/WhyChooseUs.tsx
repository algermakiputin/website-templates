import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { Monitor, CheckCircle, Users, Zap } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/site-content";

const ICON_MAP: Record<string, React.ElementType> = {
  Monitor,
  CheckCircle,
  Users,
  Zap,
};

function BenefitItem({
  benefit,
  index,
}: {
  benefit: (typeof WHY_CHOOSE_US.benefits)[0];
  index: number;
}) {
  const Icon = ICON_MAP[benefit.icon] ?? Zap;

  return (
    <div className="flex items-start gap-4">
      {/* Circular outlined icon */}
      <div
        className="flex-shrink-0 w-11 h-11 rounded-full border border-[#F5921E] flex items-center justify-center"
        aria-hidden="true"
      >
        <Icon size={18} className="text-[#F5921E]" strokeWidth={1.5} />
      </div>

      <div>
        <h3 className="font-[family-name:var(--font-oswald)] text-sm font-semibold uppercase tracking-wider text-white mb-1">
          {benefit.title}
        </h3>
        <p className="text-[#999] text-sm leading-relaxed font-[family-name:var(--font-lato)]">
          {benefit.description}
        </p>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      className="bg-[#1A1A1A] overflow-hidden"
      aria-labelledby="why-choose-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: large image */}
        <div className="relative min-h-[320px] md:min-h-[500px] lg:min-h-[560px]">
          <PlaceholderImage
            src={WHY_CHOOSE_US.image.src}
            alt={WHY_CHOOSE_US.image.alt}
            fill
            objectFit="cover"
            placeholderLabel="Why choose us background image"
          />
          {/* Right-edge dark gradient to blend into text column */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1A1A1A]/60 hidden lg:block" />
        </div>

        {/* Right: content */}
        <div className="flex items-center py-16 md:py-20 px-8 md:px-12 lg:px-16">
          <div className="max-w-md">
            <p className="section-label mb-1">{WHY_CHOOSE_US.label}</p>
            <h2
              id="why-choose-heading"
              className="section-heading text-white mb-4"
            >
              {WHY_CHOOSE_US.heading}
            </h2>
            <div className="accent-line mb-10" />

            <ul className="flex flex-col gap-8" role="list">
              {WHY_CHOOSE_US.benefits.map((benefit, i) => (
                <li key={benefit.title}>
                  <BenefitItem benefit={benefit} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
