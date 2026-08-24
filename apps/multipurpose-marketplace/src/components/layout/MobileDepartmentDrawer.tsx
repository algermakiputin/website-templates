"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Cpu, Home, Heart, Shirt, Activity, Watch, Baby, ShoppingBag } from "lucide-react";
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

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileDepartmentDrawer({ open, onClose }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} aria-hidden />
      <nav
        role="dialog"
        aria-modal="true"
        aria-label="Departments"
        className="fixed top-0 left-0 h-full w-72 bg-white z-50 flex flex-col shadow-2xl overflow-y-auto"
      >
        <div className="flex items-center justify-between px-4 py-4 bg-[#191919] text-white">
          <span className="font-black text-lg">
            <span className="text-[#EF233C]">MAR</span>TIVA
          </span>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-3 bg-[#EF233C] text-white text-xs font-bold uppercase tracking-widest">
          All Departments
        </div>

        <ul className="flex-1">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? ShoppingBag;
            return (
              <li key={cat.id}>
                <Link
                  href={`/category/${cat.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E5E2] hover:bg-[#F5F5F3] focus:outline-none focus-visible:bg-[#F5F5F3] text-sm font-medium text-[#1A1A1A]"
                >
                  <Icon size={18} className="text-[#EF233C]" />
                  {cat.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/shop"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3.5 hover:bg-[#F5F5F3] focus:outline-none focus-visible:bg-[#F5F5F3] text-sm font-semibold text-[#EF233C]"
            >
              <ShoppingBag size={18} />
              Browse all products
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
