import { Truck, RotateCcw, ShieldCheck, HeadphonesIcon } from "lucide-react";

const benefits = [
  {
    Icon: Truck,
    title: "Free shipping over ₱2,500",
    desc: "Nationwide delivery on qualifying orders.",
  },
  {
    Icon: RotateCcw,
    title: "30-day returns",
    desc: "Changed your mind? Return it hassle-free.",
  },
  {
    Icon: ShieldCheck,
    title: "Secure demo checkout",
    desc: "Connect a real payment provider for live orders.",
  },
  {
    Icon: HeadphonesIcon,
    title: "Local support",
    desc: "Talk to our PH team Mon–Fri, 8 AM–8 PM.",
  },
];

export default function BenefitsStrip() {
  return (
    <section aria-label="Shopping benefits" className="bg-white border border-[#E5E5E2] rounded-lg">
      <ul className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#E5E5E2]">
        {benefits.map(({ Icon, title, desc }) => (
          <li key={title} className="flex items-start gap-3 px-4 py-5">
            <Icon size={22} className="text-[#EF233C] flex-shrink-0 mt-0.5" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-[#1A1A1A] leading-tight">{title}</p>
              <p className="text-xs text-[#686868] mt-0.5">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
