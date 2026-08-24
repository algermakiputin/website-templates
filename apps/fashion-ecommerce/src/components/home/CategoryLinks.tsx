import Link from "next/link";
import { categoryLinks } from "@/data/site";

export default function CategoryLinks() {
  return (
    <nav
      aria-label="Quick category navigation"
      className="border-b border-[#E0DDD8] bg-[#FAF9F7]"
    >
      <div className="max-w-[1280px] mx-auto px-4">
        <div
          className="flex items-center gap-0 overflow-x-auto scrollbar-hide"
          role="list"
        >
          {categoryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              role="listitem"
              className="flex-shrink-0 px-4 sm:px-5 py-3.5 text-xs sm:text-[13px] font-medium text-[#6F6F6F] hover:text-[#121212] whitespace-nowrap border-r border-[#E0DDD8] last:border-r-0 transition-colors duration-150 hover:bg-[#F1F1EF]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
