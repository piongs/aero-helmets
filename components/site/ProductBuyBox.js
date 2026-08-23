"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { rupiah } from "@/lib/utils";

export default function ProductBuyBox({ product, whatsapp }) {
  const { add } = useCart();
  const images = [product.image, ...(product.gallery || [])];
  const [activeImg, setActiveImg] = useState(0);
  const [ukuran, setUkuran] = useState(product.ukuran?.[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const soldOut = product.status === "Habis" || product.stok === 0;

  const handleAdd = () => {
    if (soldOut) return;
    add(product, ukuran, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const waMessage = encodeURIComponent(
    `Halo, saya tertarik dengan ${product.nama} (ukuran ${ukuran || "-"}). Apakah masih tersedia?`
  );

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <div className="corner-frame relative aspect-square overflow-hidden bg-ink-2 text-cobalt">
          <span className="cf-tr" />
          <span className="cf-bl" />
          <Image src={images[activeImg]} alt={product.nama} fill className="object-cover" priority />
          {product.badge && !soldOut && (
            <span className="absolute left-0 top-4 bg-amber px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
              {product.badge}
            </span>
          )}
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative h-16 w-16 overflow-hidden border ${
                  activeImg === i ? "border-cobalt" : "border-line"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="spec-row text-slate">{product.tipe}</p>
        <h1 className="mt-1.5 font-display text-3xl font-bold text-ink md:text-4xl">{product.nama}</h1>
        <p className="mt-3 font-display text-2xl font-semibold text-cobalt">{rupiah(product.harga)}</p>

        {soldOut ? (
          <p className="mt-6 inline-block bg-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-white">
            Stok Habis
          </p>
        ) : (
          <>
            {product.ukuran?.length > 0 && (
              <div className="mt-7">
                <p className="mb-2.5 font-mono text-xs uppercase tracking-widest2 text-slate">Ukuran</p>
                <div className="flex flex-wrap gap-2">
                  {product.ukuran.map((u) => (
                    <button
                      key={u}
                      onClick={() => setUkuran(u)}
                      className={`h-10 w-14 border text-sm font-semibold transition-colors ${
                        ukuran === u ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-widest2 text-slate">Jumlah</p>
              <div className="flex items-center border border-line w-fit">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center text-ink hover:bg-steel-2">
                  <Minus size={15} />
                </button>
                <span className="w-12 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stok, q + 1))} className="flex h-11 w-11 items-center justify-center text-ink hover:bg-steel-2">
                  <Plus size={15} />
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 bg-cobalt py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-2"
              >
                {added ? (
                  <>
                    <Check size={16} /> Ditambahkan
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} /> Tambah ke Keranjang
                  </>
                )}
              </button>
              <a
                href={`https://wa.me/${whatsapp}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center border border-line py-3.5 text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
              >
                Tanya via WA
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
