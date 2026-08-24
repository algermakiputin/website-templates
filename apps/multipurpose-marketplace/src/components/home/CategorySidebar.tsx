import Link from "next/link";
import {
  Cpu,
  Home,
  Heart,
  Shirt,
  Activity,
  Watch,
  Baby,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { categories } from "@/data/categories";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Cpu,
  Home,
  Heart,
  Shirt,
  Activity,
  Watch,
  Baby,
};

export default function CategorySidebar() {
  return (
    <aside className="w-full" aria-label="Product categories">
      <div className="bg-[#191919] text-white px-4 py-3">
        <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <ShoppingBag size={14} />
          All Categories
        </span>
      </div>
      <nav>
        <ul className="bg-white border border-[#E5E5E2] border-t-0 divide-y divide-[#E5E5E2]">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? ShoppingBag;
            return (
              <li key={cat.id}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5F5F3] hover:text-[#EF233C] focus:outline-none focus-visible:bg-[#F5F5F3] focus-visible:text-[#EF233C] text-sm text-[#1A1A1A] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} className="text-[#EF233C] flex-shrink-0" />
                    {cat.name}
                  </span>
                  <ChevronRight size={14} className="text-[#686868] group-hover:text-[#EF233C]" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
