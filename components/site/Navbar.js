"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingCart, ChevronRight } from "lucide-react";
import { useCart } from "@/components/CartProvider";

const LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/katalog", label: "Koleksi" },
  { href: "/tentang", label: "Tentang" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur border-b border-white/10" : "bg-ink"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-5 md:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center border border-amber/70">
            <span className="absolute inset-0 border border-cobalt translate-x-1 translate-y-1 -z-10 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            <span className="font-display text-lg font-bold text-amber">A</span>
          </span>
          <span className="truncate font-display text-base font-bold tracking-wide text-white sm:text-xl">
            AERO<span className="text-cobalt">/</span>HELMETS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13px] font-semibold uppercase tracking-widest2 transition-colors ${
                  active ? "text-white" : "text-white/55 hover:text-white/90"
                }`}
              >
                {link.label}
                {active && <span className="absolute -bottom-[15px] left-0 right-0 h-[2px] bg-amber" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="/keranjang"
            className="relative flex h-9 w-9 items-center justify-center text-white/85 hover:text-white"
            aria-label="Keranjang"
          >
            <ShoppingCart size={20} strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-ink px-5 pb-5 pt-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between border-b border-white/10 py-3.5 text-sm font-semibold uppercase tracking-widest2 text-white/85"
            >
              {link.label}
              <ChevronRight size={16} className="text-white/40" />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
