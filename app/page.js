import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Feather, Wind, Wrench } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ProductCard from "@/components/site/ProductCard";
import { getSettings, getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, categories, featured] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ unggulan: true }),
  ]);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-blueprint-grid opacity-70" />
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-cobalt/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-5 md:grid-cols-2 md:items-center md:px-8 md:py-24">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-amber">
              UMKM Lokal // Sejak 2024
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {settings.heroTitle || "Keamanan Tanpa Kompromi."}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
              {settings.heroSubtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/katalog"
                className="group flex items-center gap-2 bg-cobalt px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-2"
              >
                Lihat Koleksi
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/tentang"
                className="flex items-center gap-2 border border-white/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white/85 transition-colors hover:border-white/60 hover:text-white"
              >
                Tentang Kami
              </Link>
            </div>
          </div>

          <div className="corner-frame relative aspect-[4/5] text-amber md:aspect-[3/4]">
            <span className="cf-tr" />
            <span className="cf-bl" />
            <Image
              src={settings.heroImage}
              alt="Aero Helmets"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-4 sm:px-5 py-5 font-mono text-[11px] uppercase tracking-wider text-white/50 md:justify-between md:gap-x-8 md:px-8">
            <span>SERT // SNI</span>
            <span>SERT // DOT</span>
            <span>SERT // ECE 22.06</span>
            <span>ORIGIN // BANDUNG, ID</span>
            <span>GARANSI // 12 BULAN</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-20 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Jelajahi</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">Kategori Koleksi</h2>
          </div>
          <Link href="/katalog" className="hidden text-sm font-semibold text-cobalt hover:text-cobalt-2 md:block">
            Semua Kategori →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/katalog?kategori=${cat.id}`}
              className={`group relative overflow-hidden bg-ink text-white ${
                i === 0 ? "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={cat.image}
                alt={cat.nama}
                fill
                className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-45"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="font-display text-xl font-bold">{cat.nama}</p>
                <p className="mt-1 max-w-xs text-xs text-white/60 line-clamp-2">{cat.deskripsi}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-steel-2/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 py-20 md:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Unggulan</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">Produk Pilihan</h2>
            </div>
            <Link href="/katalog" className="hidden text-sm font-semibold text-cobalt hover:text-cobalt-2 md:block">
              Semua Produk →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* SPEC / WHY SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-20 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Rekayasa</p>
        <h2 className="mt-2 max-w-lg font-display text-3xl font-bold text-ink md:text-4xl">
          Dibangun dari spesifikasi, bukan sekadar gaya.
        </h2>

        <div className="mt-12 grid gap-px overflow-hidden bg-line md:grid-cols-4">
          {[
            { icon: ShieldCheck, k: "SERTIFIKASI", v: "SNI · DOT · ECE 22.06" },
            { icon: Feather, k: "BOBOT RATA-RATA", v: "980 – 1600 gram" },
            { icon: Wind, k: "AERODINAMIKA", v: "Wind-tunnel tested" },
            { icon: Wrench, k: "MATERIAL", v: "Carbon, Fiberglass, ABS" },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="bg-steel p-7">
              <Icon size={22} className="text-cobalt" strokeWidth={1.6} />
              <p className="mt-5 spec-row text-slate">{k}</p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-5 py-16 md:flex-row md:items-center md:px-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
              Butuh rekomendasi ukuran atau tipe helm?
            </h3>
            <p className="mt-2 text-white/55">Tim kami siap membantu lewat WhatsApp, respons cepat setiap hari kerja.</p>
          </div>
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-2 bg-amber px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-amber/85"
          >
            Chat via WhatsApp
          </a>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
