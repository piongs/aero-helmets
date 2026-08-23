import Link from "next/link";
import { AtSign, Users, MapPin, Phone, Mail } from "lucide-react";

export default function Footer({ settings = {} }) {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center border border-amber/70">
                <span className="font-display text-lg font-bold text-amber">A</span>
              </span>
              <span className="font-display text-xl font-bold tracking-wide text-white">
                AERO<span className="text-cobalt">/</span>HELMETS
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              {settings.deskripsi || "Merek helm UMKM lokal — rekayasa aerodinamika, standar keamanan SNI/DOT/ECE."}
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 hover:border-amber hover:text-amber transition-colors" aria-label="Instagram">
                <AtSign size={16} />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 hover:border-amber hover:text-amber transition-colors" aria-label="Facebook">
                <Users size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-white/40">Navigasi</p>
            <ul className="space-y-2.5 text-sm">
              {[["/", "Beranda"], ["/katalog", "Koleksi"], ["/tentang", "Tentang Kami"], ["/faq", "FAQ"]].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-white/60 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-white/40">Kategori</p>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>Racing Series</li>
              <li>Urban Collection</li>
              <li>Vintage Gear</li>
              <li>Adventure & Touring</li>
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-white/40">Hubungi Kami</p>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-cobalt" />
                <span>{settings.alamat || "Bandung, Jawa Barat"}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-cobalt" />
                <span>+{settings.whatsapp || "6281234567890"}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-cobalt" />
                <span>{settings.email || "halo@aerohelmets.id"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Aero Helmets. UMKM Lokal Indonesia.</p>
          <p className="font-mono">SNI // DOT // ECE 22.06</p>
        </div>
      </div>
    </footer>
  );
}
