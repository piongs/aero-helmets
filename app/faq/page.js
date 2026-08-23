"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

export default function FaqPage() {
  const [faqs, setFaqs] = useState([]);
  const [settings, setSettings] = useState({});
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/api/faqs").then((r) => r.json()).then(setFaqs);
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const filtered = faqs.filter(
    (f) =>
      f.pertanyaan.toLowerCase().includes(q.toLowerCase()) ||
      f.jawaban.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 sm:px-5 py-14 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Bantuan</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl md:text-5xl">Pertanyaan Umum</h1>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari pertanyaan..."
          className="mt-8 w-full border border-line bg-white px-4 py-3 text-sm outline-none focus:border-cobalt"
        />

        <div className="mt-8 divide-y divide-line border-y border-line">
          {filtered.map((f) => (
            <div key={f.id}>
              <button
                onClick={() => setOpen(open === f.id ? null : f.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-lg font-semibold text-ink">{f.pertanyaan}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-slate transition-transform ${open === f.id ? "rotate-180" : ""}`}
                />
              </button>
              {open === f.id && <p className="pb-5 leading-relaxed text-slate">{f.jawaban}</p>}
            </div>
          ))}
          {filtered.length === 0 && <p className="py-10 text-center text-slate">Tidak ada hasil ditemukan.</p>}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
