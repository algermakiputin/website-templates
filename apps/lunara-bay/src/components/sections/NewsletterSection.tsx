/* eslint-disable @next/next/no-img-element */
import NewsletterForm from "@/components/ui/NewsletterForm";

export default function NewsletterSection() {
  return (
    <section
      aria-label="Newsletter subscription"
      className="relative overflow-hidden bg-[#23384D] py-16 sm:py-20"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/newsletter-bg.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-[#28C978] text-xs font-semibold tracking-[0.14em] uppercase mb-3">
              Stay in the loop
            </p>
            <h2 className="text-white font-bold text-3xl sm:text-4xl leading-tight mb-4">
              Subscribe to our newsletter
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Receive seasonal travel ideas, exclusive early-booking offers, and news from the
              Mactan coastline — delivered a few times a year, never spammy.
            </p>
          </div>

          {/* Form */}
          <div>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
