"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ProductCard from "@/components/site/ProductCard";

function KatalogInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [settings, setSettings] = useState({});
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const q = searchParams.get("q") || "";
  const kategori = searchParams.get("kategori") || "";
  const sort = searchParams.get("sort") || "";

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/katalog?${params.toString()}`);
  };

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCategories);
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const load = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (kategori) params.set("kategori", kategori);
    if (sort) params.set("sort", sort);
    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, [q, kategori, sort]);

  useEffect(() => {
    load();
  }, [load]);

  const activeCat = categories.find((c) => c.id === kategori);

  return (
    <>
      <Navbar />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 py-14 md:px-8">
          <p className="font-mono text-xs uppercase tracking-widest2 text-amber">Koleksi Lengkap</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            {activeCat ? activeCat.nama : "Semua Produk"}
          </h1>
          {activeCat && <p className="mt-3 max-w-lg text-white/55">{activeCat.deskripsi}</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-10 md:px-8">
        {/* Search + Sort bar */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" />
            <input
              defaultValue={q}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="Cari helm, tipe, atau kategori..."
              className="w-full border border-line bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-cobalt"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="flex items-center gap-2 border border-line bg-white px-4 py-3 text-sm font-medium md:hidden"
            >
              <SlidersHorizontal size={15} /> Filter
            </button>
            <select
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="border border-line bg-white px-4 py-3 text-sm outline-none focus:border-cobalt"
            >
              <option value="">Urutkan: Terbaik</option>
              <option value="terbaru">Terbaru</option>
              <option value="harga-asc">Harga: Rendah ke Tinggi</option>
              <option value="harga-desc">Harga: Tinggi ke Rendah</option>
            </select>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[220px_1fr]">
          {/* Category filter sidebar */}
          <aside className={`${showFilters ? "block" : "hidden"} md:block`}>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest2 text-slate">Kategori</p>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => updateParam("kategori", "")}
                className={`px-3 py-2 text-left text-sm font-medium transition-colors ${
                  !kategori ? "bg-ink text-white" : "text-ink hover:bg-steel-2"
                }`}
              >
                Semua Kategori
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateParam("kategori", cat.id)}
                  className={`px-3 py-2 text-left text-sm font-medium transition-colors ${
                    kategori === cat.id ? "bg-ink text-white" : "text-ink hover:bg-steel-2"
                  }`}
                >
                  {cat.nama}
                </button>
              ))}
            </div>
          </aside>

          {/* Product grid */}
          <div>
            {(q || kategori) && (
              <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate">
                <span>Filter aktif:</span>
                {q && (
                  <span className="flex items-center gap-1.5 bg-steel-2 px-2.5 py-1">
                    &ldquo;{q}&rdquo; <X size={13} className="cursor-pointer" onClick={() => updateParam("q", "")} />
                  </span>
                )}
                {activeCat && (
                  <span className="flex items-center gap-1.5 bg-steel-2 px-2.5 py-1">
                    {activeCat.nama} <X size={13} className="cursor-pointer" onClick={() => updateParam("kategori", "")} />
                  </span>
                )}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] animate-pulse bg-steel-2" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center border border-dashed border-line py-20 text-center">
                <p className="font-display text-xl font-semibold text-ink">Produk tidak ditemukan</p>
                <p className="mt-1 text-sm text-slate">Coba ubah kata kunci atau kategori pencarian.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
                {products.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}

export default function KatalogPage() {
  return (
    <Suspense fallback={null}>
      <KatalogInner />
    </Suspense>
  );
}
