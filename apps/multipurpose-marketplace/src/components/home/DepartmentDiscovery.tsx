import Link from "next/link";
import { Cpu, Home, Heart, Shirt, Activity, Baby } from "lucide-react";

const departments = [
  { label: "Tech", href: "/category/electronics", Icon: Cpu, color: "bg-blue-500" },
  { label: "Home", href: "/category/home-living", Icon: Home, color: "bg-amber-500" },
  { label: "Wellness", href: "/category/health-beauty", Icon: Heart, color: "bg-rose-500" },
  { label: "Style", href: "/category/fashion", Icon: Shirt, color: "bg-violet-500" },
  { label: "Outdoors", href: "/category/sports-outdoors", Icon: Activity, color: "bg-emerald-500" },
  { label: "Family", href: "/category/kids-family", Icon: Baby, color: "bg-orange-500" },
];

export default function DepartmentDiscovery() {
  return (
    <section aria-labelledby="dept-discovery-title" className="bg-[#191919] rounded-lg px-6 py-8">
      <h2
        id="dept-discovery-title"
        className="text-center text-xs font-bold uppercase tracking-widest text-white/50 mb-6"
      >
        Shop by department
      </h2>
      <ul className="grid grid-cols-3 sm:grid-cols-6 gap-4">
        {departments.map(({ label, href, Icon, color }) => (
          <li key={label}>
            <Link
              href={href}
              className="flex flex-col items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] rounded-lg p-2"
            >
              <div
                className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center transition-transform duration-150 group-hover:scale-110`}
              >
                <Icon size={22} className="text-white" aria-hidden />
              </div>
              <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
