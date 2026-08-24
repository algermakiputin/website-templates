import { Mail, Phone, MapPin } from "lucide-react";
import { FOOTER, SITE } from "@/data/site-content";

/** Single upward-pointing orange chevron rising from the bottom edge. */
function FooterChevron() {
  return (
    <svg
      className="footer-chevron"
      viewBox="0 0 720 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Upward mirror of the hero V — same viewBox, width & scaling stroke */}
      <path
        d="M 6 280 L 360 6 L 714 280"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="contact-footer" role="contentinfo">
      <div className="contact-grid">
        {/* Email */}
        <div className="contact-item">
          <div className="contact-icon">
            <Mail size={22} strokeWidth={1.5} />
          </div>
          <div className="contact-content">
            <h3>{FOOTER.email.label}</h3>
            <a href={FOOTER.email.href}>{FOOTER.email.value}</a>
          </div>
        </div>

        {/* Phone */}
        <div className="contact-item">
          <div className="contact-icon">
            <Phone size={22} strokeWidth={1.5} />
          </div>
          <div className="contact-content">
            <h3>{FOOTER.phone.label}</h3>
            <p>
              <a href={`tel:${FOOTER.phone.primary.replace(/[^+\d]/g, "")}`}>
                {FOOTER.phone.primary}
              </a>
            </p>
            <p>
              <a href={`tel:${FOOTER.phone.secondary.replace(/[^+\d]/g, "")}`}>
                {FOOTER.phone.secondary}
              </a>
            </p>
          </div>
        </div>

        {/* Address */}
        <div className="contact-item">
          <div className="contact-icon">
            <MapPin size={22} strokeWidth={1.5} />
          </div>
          <div className="contact-content">
            <h3>{FOOTER.address.label}</h3>
            <p>{FOOTER.address.street}</p>
            <p>{FOOTER.address.city}</p>
          </div>
        </div>
      </div>

      <FooterChevron />

      <div className="footer-copyright">
        <span>© {new Date().getFullYear()} Northstar Digital. All Rights Reserved.</span>
        <span aria-hidden="true"> · </span>
        <span>
          Designed by <a href="#home">{SITE.name}</a>
        </span>
      </div>
    </footer>
  );
}
