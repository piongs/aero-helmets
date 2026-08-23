"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  HelpCircle,
  Settings,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/produk", label: "Produk", icon: Package },
  { href: "/admin/kategori", label: "Kategori", icon: Tags },
  { href: "/admin/pesanan", label: "Pesanan", icon: ClipboardList },
  { href: "/admin/pesan", label: "Pesan Masuk", icon: Mail },
  { href: "/admin/faq", label: "FAQ", icon: HelpCircle },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
];

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-amber/70">
        <span className="font-display text-lg font-bold text-amber">A</span>
      </span>
      <span className="font-display text-base font-bold tracking-wide">
        AERO<span className="text-cobalt">/</span>ADMIN
      </span>
    </div>
  );
}

function NavLinks({ pathname, onNavigate }) {
  return (
    <nav className="flex-1 space-y-1 px-3 py-5">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
              active ? "bg-cobalt text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon size={17} strokeWidth={1.8} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function FooterLinks({ onLogout }) {
  return (
    <div className="space-y-1 border-t border-white/10 px-3 py-4">
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white"
      >
        <ExternalLink size={17} strokeWidth={1.8} />
        Lihat Situs
      </a>
      <button
        onClick={onLogout}
        className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white"
      >
        <LogOut size={17} strokeWidth={1.8} />
        Keluar
      </button>
    </div>
  );
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => setDrawerOpen(false), [pathname]);

  if (pathname === "/admin/login") return children;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen flex-col bg-steel md:flex-row">
      {/* Mobile top bar */}
      <header className="flex items-center justify-between border-b border-white/10 bg-ink px-4 py-3.5 text-white md:hidden">
        <BrandMark />
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Buka menu"
          className="flex h-9 w-9 items-center justify-center text-white"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Mobile slide-out drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col bg-ink text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <BrandMark />
              <button onClick={() => setDrawerOpen(false)} aria-label="Tutup menu" className="text-white/70">
                <X size={22} />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
            <FooterLinks onLogout={handleLogout} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col bg-ink text-white md:flex">
        <div className="border-b border-white/10 px-6 py-5">
          <BrandMark />
        </div>
        <NavLinks pathname={pathname} />
        <FooterLinks onLogout={handleLogout} />
      </aside>

      <main className="flex-1 md:ml-60">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 sm:py-8 md:px-10 md:py-10">{children}</div>
      </main>
    </div>
  );
}
