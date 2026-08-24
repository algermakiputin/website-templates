import Link from "next/link";
import { categories } from "@/data/categories";

export default function DepartmentNavigation() {
  return (
    <nav
      aria-label="Department navigation"
      className="bg-[#EF233C] text-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <ul className="flex items-center overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/category/${cat.slug}`}
                className="block whitespace-nowrap px-4 py-3 text-sm font-semibold hover:bg-[#c9122a] focus:outline-none focus-visible:bg-[#c9122a] transition-colors"
              >
                {cat.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/shop"
              className="block whitespace-nowrap px-4 py-3 text-sm font-semibold hover:bg-[#c9122a] focus:outline-none focus-visible:bg-[#c9122a] transition-colors"
            >
              All departments
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
