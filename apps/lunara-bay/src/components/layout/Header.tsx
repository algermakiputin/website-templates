import { navItems } from "@/data/site";
import MobileNavigation from "./MobileNavigation";

export default function Header() {
  return (
    <header className="bg-[#23384D] sticky top-0 z-50 shadow-lg" role="banner">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none group" aria-label="Lunara Bay Resort — Home">
          <span className="text-white font-bold text-lg tracking-tight group-hover:text-[#28C978] transition-colors duration-200">
            Lunara Bay
          </span>
          <span className="text-[#28C978] text-[10px] font-medium tracking-[0.18em] uppercase">
            Resort · Mactan, Cebu
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-white/75 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#stays"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#28C978] hover:bg-[#1fa862] text-[#17212B] font-semibold text-sm px-4 py-2 rounded-xl transition-colors duration-200 whitespace-nowrap"
          >
            Book your stay
          </a>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
