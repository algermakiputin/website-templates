"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/site";

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors duration-150"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-16 left-0 right-0 z-40 lg:hidden bg-[#23384D] border-t border-white/10 transition-all duration-200 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="max-w-[1180px] mx-auto px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 font-medium text-base px-4 py-3 rounded-xl transition-all duration-150"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#stays"
            onClick={() => setOpen(false)}
            className="mt-2 bg-[#28C978] hover:bg-[#1fa862] text-[#17212B] font-semibold text-base px-4 py-3 rounded-xl text-center transition-colors duration-200"
          >
            Book your stay
          </a>
        </nav>
      </div>
    </>
  );
}
