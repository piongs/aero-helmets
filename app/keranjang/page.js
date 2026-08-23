"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { useCart } from "@/components/CartProvider";
import { rupiah } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQty, remove, total, clear, loaded } = useCart();
  const [settings, setSettings] = useState({});
  const [form, setForm] = useState({ nama: "", telp: "", alamat: "", catatan: "" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!items.length || !form.nama || !form.telp || !form.alamat) return;
    setSubmitting(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, items }),
    });
    const data = await res.json();
    setSubmitting(false);
    setResult(data);
    clear();

    const lines = items.map((it) => `- ${it.nama} (${it.ukuran}) x${it.qty}`).join("%0A");
    const msg = `Halo, saya ingin memesan (kode ${data.kodePesanan}):%0A${lines}%0A%0ATotal: ${rupiah(total)}%0ANama: ${form.nama}%0AAlamat: ${form.alamat}%0ACatatan: ${form.catatan || "-"}`;
    window.open(`https://wa.me/${settings.whatsapp}?text=${msg}`, "_blank");
  };

  if (result) {
    return (
      <>
        <Navbar />
        <section className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center sm:px-5 md:px-8">
          <div className="flex h-16 w-16 items-center justify-center border-2 border-cobalt">
            <ShoppingBag size={28} className="text-cobalt" />
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-cobalt">Pesanan Diterima</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink">Kode: {result.kodePesanan}</h1>
          <p className="mt-3 text-slate">
            Kami sudah membuka WhatsApp untuk konfirmasi pesanan. Simpan kode pesanan Anda untuk referensi.
          </p>
          <a href="/katalog" className="mt-8 bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white">
            Lanjut Belanja
          </a>
        </section>
        <Footer settings={settings} />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-14 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Keranjang</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Keranjang Belanja</h1>

        {!loaded ? null : items.length === 0 ? (
          <div className="mt-16 flex flex-col items-center border border-dashed border-line py-20 text-center">
            <ShoppingBag size={32} className="text-slate" />
            <p className="mt-4 font-display text-xl font-semibold text-ink">Keranjang masih kosong</p>
            <a href="/katalog" className="mt-6 bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white">
              Mulai Belanja
            </a>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_360px]">
            <div className="divide-y divide-line border-y border-line">
              {items.map((it) => (
                <div key={`${it.produkId}-${it.ukuran}`} className="flex gap-4 py-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-ink-2">
                    <Image src={it.image} alt={it.nama} fill className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="font-display text-lg font-semibold text-ink">{it.nama}</p>
                        <p className="spec-row text-slate">Ukuran: {it.ukuran}</p>
                      </div>
                      <button onClick={() => remove(it.produkId, it.ukuran)} className="h-fit text-slate hover:text-ink">
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button onClick={() => updateQty(it.produkId, it.ukuran, it.qty - 1)} className="flex h-8 w-8 items-center justify-center hover:bg-steel-2">
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm">{it.qty}</span>
                        <button onClick={() => updateQty(it.produkId, it.ukuran, it.qty + 1)} className="flex h-8 w-8 items-center justify-center hover:bg-steel-2">
                          <Plus size={13} />
                        </button>
                      </div>
                      <p className="font-semibold text-ink">{rupiah(it.harga * it.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="bg-steel-2/60 p-6">
                <div className="flex justify-between text-sm text-slate">
                  <span>Subtotal</span>
                  <span>{rupiah(total)}</span>
                </div>
                <div className="mt-2 flex justify-between font-display text-xl font-bold text-ink">
                  <span>Total</span>
                  <span>{rupiah(total)}</span>
                </div>

                <form onSubmit={handleCheckout} className="mt-6 space-y-3">
                  <input
                    required
                    placeholder="Nama Lengkap"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="w-full border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
                  />
                  <input
                    required
                    placeholder="No. WhatsApp"
                    value={form.telp}
                    onChange={(e) => setForm({ ...form, telp: e.target.value })}
                    className="w-full border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
                  />
                  <textarea
                    required
                    placeholder="Alamat Pengiriman"
                    rows={3}
                    value={form.alamat}
                    onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                    className="w-full border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
                  />
                  <input
                    placeholder="Catatan (opsional)"
                    value={form.catatan}
                    onChange={(e) => setForm({ ...form, catatan: e.target.value })}
                    className="w-full border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
                  />
                  <button
                    disabled={submitting}
                    className="w-full bg-cobalt py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-2 disabled:opacity-60"
                  >
                    {submitting ? "Memproses..." : "Checkout via WhatsApp"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </section>
      <Footer settings={settings} />
    </>
  );
}
