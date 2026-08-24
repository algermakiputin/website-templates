import Image from "next/image";
import Button from "@/components/ui/Button";
import { CREATIVE_TEAM } from "@/data/site-content";

/** A single 45°-rotated tile with an upright, cover-cropped image inside. */
function Diamond({
  src,
  focus,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  focus: string;
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`diamond ${className}`}>
      <div className="diamond-media">
        <div className="diamond-fill">
          <Image
            src={src}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            style={{ objectFit: "cover", objectPosition: focus }}
          />
        </div>
      </div>
    </div>
  );
}

function CreativeCollage() {
  const { primary, central, portrait, energy } = CREATIVE_TEAM.collage;
  return (
    <>
      <svg
        className="collage-v"
        viewBox="0 0 760 360"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 10 0 L 380 340 L 750 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinejoin="miter"
        />
      </svg>

      <Diamond
        src={central.src}
        focus={central.focus}
        className="tile-central"
        sizes="(max-width: 767px) 60vw, (max-width: 1199px) 30vw, 480px"
      />
      <Diamond
        src={primary.src}
        focus={primary.focus}
        className="tile-primary"
        sizes="(max-width: 767px) 68vw, (max-width: 1199px) 34vw, 520px"
        priority
      />
      <Diamond
        src={energy.src}
        focus={energy.focus}
        className="tile-energy"
        sizes="(max-width: 767px) 56vw, (max-width: 1199px) 28vw, 440px"
      />
      <Diamond
        src={portrait.src}
        focus={portrait.focus}
        className="tile-portrait"
        sizes="(max-width: 1199px) 22vw, 340px"
      />
    </>
  );
}

export default function CreativeTeam() {
  return (
    <section id="about" className="creative-section" aria-labelledby="creative-team-heading">
      <div className="creative-inner">
        <div className="creative-copy">
          <p className="section-label mb-1">{CREATIVE_TEAM.label}</p>
          <h2
            id="creative-team-heading"
            className="section-heading text-[#1A1A1A] mb-4 whitespace-pre-line"
          >
            {CREATIVE_TEAM.heading}
          </h2>
          <div className="accent-line mb-6" />
          <p className="creative-desc font-[family-name:var(--font-lato)]">
            {CREATIVE_TEAM.description}
          </p>
          <Button
            label={CREATIVE_TEAM.ctaLabel}
            href={CREATIVE_TEAM.ctaHref}
            variant="orange"
            className="creative-cta"
          />
        </div>

        <div className="creative-collage" aria-hidden="true">
          <CreativeCollage />
        </div>
      </div>
    </section>
  );
}
