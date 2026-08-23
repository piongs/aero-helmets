"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock, Check } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

export default function ContactPage() {
  const [settings, setSettings] = useState({});
  const [form, setForm] = useState({ nama: "", email: "", telp: "", pesan: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSubmitting(false);
    setSent(true);
    setForm({ nama: "", email: "", telp: "", pesan: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-14 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">Kontak</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl md:text-5xl">Hubungi Kami</h1>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-cobalt" />
                <div>
                  <p className="font-semibold text-ink">Alamat</p>
                  <p className="text-sm text-slate">{settings.alamat}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={20} className="mt-0.5 shrink-0 text-cobalt" />
                <div>
                  <p className="font-semibold text-ink">WhatsApp</p>
                  <p className="text-sm text-slate">+{settings.whatsapp}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={20} className="mt-0.5 shrink-0 text-cobalt" />
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <p className="text-sm text-slate">{settings.email}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock size={20} className="mt-0.5 shrink-0 text-cobalt" />
                <div>
                  <p className="font-semibold text-ink">Jam Operasional</p>
                  <p className="text-sm text-slate">{settings.jamOperasional}</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              placeholder="Nama Lengkap"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              className="w-full border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-cobalt"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-cobalt"
              />
              <input
                placeholder="No. Telepon"
                value={form.telp}
                onChange={(e) => setForm({ ...form, telp: e.target.value })}
                className="w-full border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-cobalt"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="Pesan Anda"
              value={form.pesan}
              onChange={(e) => setForm({ ...form, pesan: e.target.value })}
              className="w-full border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-cobalt"
            />
            <button
              disabled={submitting}
              className="flex items-center justify-center gap-2 bg-cobalt px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-2 disabled:opacity-60"
            >
              {sent ? (
                <>
                  <Check size={16} /> Terkirim
                </>
              ) : submitting ? (
                "Mengirim..."
              ) : (
                "Kirim Pesan"
              )}
            </button>
          </form>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
