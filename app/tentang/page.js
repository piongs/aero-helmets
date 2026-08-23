import Image from "next/image";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-14 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Tentang Kami</p>
        <h1 className="mt-2 max-w-2xl font-display text-3xl font-bold text-ink sm:text-4xl md:text-5xl">
          {settings.namaToko} — {settings.tagline}
        </h1>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="corner-frame relative aspect-[4/5] text-cobalt">
            <span className="cf-tr" />
            <span className="cf-bl" />
            <Image src={settings.tentangImage} alt={settings.namaToko} fill className="object-cover" />
          </div>
          <div>
            <p className="leading-relaxed text-slate">{settings.tentangKami}</p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-ink">3+</p>
                <p className="spec-row text-slate">Tahun Berkarya</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink">5</p>
                <p className="spec-row text-slate">Lini Koleksi</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink">SNI</p>
                <p className="spec-row text-slate">Standar Wajib</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
