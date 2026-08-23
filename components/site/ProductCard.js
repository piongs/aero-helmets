"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { rupiah } from "@/lib/utils";

export default function ProductCard({ product, index = 0 }) {
  const soldOut = product.status === "Habis" || product.stok === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link href={`/produk/${product.slug}`} className="group block">
        <div className="corner-frame relative overflow-hidden bg-ink-2 text-cobalt aspect-[4/5]">
          <span className="cf-tr" />
          <span className="cf-bl" />
          <Image
            src={product.image}
            alt={product.nama}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-[1.06] ${
              soldOut ? "grayscale opacity-60" : ""
            }`}
          />
          {product.badge && !soldOut && (
            <span className="absolute left-0 top-4 bg-amber px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
              {product.badge}
            </span>
          )}
          {soldOut && (
            <span className="absolute left-0 top-4 bg-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/80">
              Habis
            </span>
          )}
        </div>

        <div className="pt-3.5">
          <p className="spec-row text-slate">{product.tipe}</p>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink group-hover:text-cobalt transition-colors">
            {product.nama}
          </h3>
          <p className="mt-1.5 font-semibold text-ink">{rupiah(product.harga)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
