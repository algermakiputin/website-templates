import Link from "next/link";

interface ButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "orange" | "outline-orange" | "outline-white";
  className?: string;
  type?: "button" | "submit";
}

export default function Button({
  label,
  href,
  onClick,
  variant = "orange",
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-[family-name:var(--font-oswald)] text-xs font-semibold tracking-widest uppercase px-7 py-3.5 min-h-[44px] rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 cursor-pointer";

  const variants = {
    orange:
      "bg-[#F5921E] text-white hover:bg-[#E07D10] focus-visible:outline-[#F5921E]",
    "outline-orange":
      "border border-[#F5921E] text-[#F5921E] hover:bg-[#F5921E] hover:text-white focus-visible:outline-[#F5921E]",
    "outline-white":
      "border border-white text-white hover:bg-white hover:text-[#1A1A1A] focus-visible:outline-white",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls}>
      {label}
    </button>
  );
}
