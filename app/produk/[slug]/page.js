import { notFound } from "next/navigation";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ProductCard from "@/components/site/ProductCard";
import ProductBuyBox from "@/components/site/ProductBuyBox";
import { getProductBySlug, getRelatedProducts, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const [related, settings] = await Promise.all([
    getRelatedProducts(product.kategoriId, product.id),
    getSettings(),
  ]);

  return (
    <>
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-10 md:px-8 md:py-14">
        <ProductBuyBox product={product} whatsapp={settings.whatsapp} />

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Deskripsi</p>
            <p className="mt-3 leading-relaxed text-slate">{product.deskripsi}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Spesifikasi</p>
            <dl className="mt-3 divide-y divide-line border-y border-line">
              {[
                ["TIPE", product.tipe],
                ["SERTIFIKASI", product.sertifikasi],
                ["BERAT", product.berat],
                ["MATERIAL", product.material],
                ["STOK", `${product.stok} unit`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-2.5">
                  <dt className="spec-row text-slate">{k}</dt>
                  <dd className="text-sm font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Serupa</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">Produk Lainnya</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      <Footer settings={settings} />
    </>
  );
}
