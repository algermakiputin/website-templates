import { FaFacebook, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube, FaDribbble } from "react-icons/fa6";
import { Globe } from "lucide-react";
import { GET_IN_TOUCH } from "@/data/site-content";

const ICON_MAP: Record<string, React.ElementType> = {
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  Linkedin: FaLinkedinIn,
  Twitter: FaXTwitter,
  Dribbble: FaDribbble,
  Youtube: FaYoutube,
  Globe,
};

export default function GetInTouch() {
  return (
    <section id="contact" className="contact-social" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="contact-social-heading">
        <span className="text-[#F5921E]">{GET_IN_TOUCH.label}</span> {GET_IN_TOUCH.heading}
      </h2>

      <div className="contact-social-row" role="list" aria-label="Social media links">
        {GET_IN_TOUCH.socialLinks.map((social) => {
          const Icon = ICON_MAP[social.icon] ?? Globe;
          return (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              role="listitem"
              className="social-link"
            >
              <Icon size={17} strokeWidth={1.5} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
