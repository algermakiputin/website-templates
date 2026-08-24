import Link from "next/link";

export default function UtilityBar() {
  return (
    <div className="bg-[#121212] text-white text-xs">
      <div className="max-w-[1280px] mx-auto px-4 h-9 flex items-center justify-between gap-4">
        <span className="hidden sm:block text-[#9E9E9E]">
          Free shipping on orders over ₱3,500
        </span>
        <div className="flex items-center gap-4 sm:gap-6 mx-auto sm:mx-0">
          <span className="text-[#CCCCCC]">30-day free returns</span>
          <span className="hidden md:block text-[#555]">|</span>
          <span className="hidden md:block text-[#CCCCCC]">Secure checkout</span>
        </div>
        <Link
          href="/about#contact"
          className="hidden sm:block text-[#9E9E9E] hover:text-white transition-colors duration-150"
        >
          Support
        </Link>
      </div>
    </div>
  );
}
