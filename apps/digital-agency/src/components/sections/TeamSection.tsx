import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { TEAM_SECTION } from "@/data/site-content";

function MemberCard({
  member,
}: {
  member: (typeof TEAM_SECTION.members)[0];
}) {
  return (
    <div className="flex flex-col items-center text-center group">
      {/* Square portrait — grayscale, colour on hover */}
      <div className="relative w-full aspect-square overflow-hidden mb-3">
        <PlaceholderImage
          src={member.image}
          alt={member.alt}
          fill
          objectFit="cover"
          placeholderLabel={member.name}
          className="grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
      </div>
      <p className="font-[family-name:var(--font-oswald)] text-sm font-bold tracking-wider text-white uppercase">
        {member.name}
      </p>
      <p className="text-[#999] text-xs tracking-wider mt-0.5 font-[family-name:var(--font-lato)]">
        {member.role}
      </p>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section
      id="team"
      className="bg-[#1A1A1A] py-20 md:py-28"
      aria-labelledby="team-heading"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          {/* Left: intro text */}
          <div>
            <p className="section-label mb-1">{TEAM_SECTION.label}</p>
            <h2
              id="team-heading"
              className="section-heading text-white mb-4"
            >
              {TEAM_SECTION.heading}
            </h2>
            <div className="accent-line mb-6" />
            <p className="text-[#999] text-sm leading-relaxed mb-5 max-w-xs font-[family-name:var(--font-lato)]">
              {TEAM_SECTION.description}
            </p>
            <p className="text-[#999] text-sm leading-relaxed mb-8 max-w-xs font-[family-name:var(--font-lato)]">
              {TEAM_SECTION.secondaryText}
            </p>
            <Button label={TEAM_SECTION.ctaLabel} href={TEAM_SECTION.ctaHref} variant="orange" />
          </div>

          {/* Right: 3×2 member grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-10 gap-x-6 md:gap-x-8">
            {TEAM_SECTION.members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
