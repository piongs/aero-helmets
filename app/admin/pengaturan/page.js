"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PageHeader, Field, inputClass } from "@/components/admin/ui";

export default function AdminPengaturanPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [cred, setCred] = useState({ username: "", currentPassword: "", password: "" });
  const [credError, setCredError] = useState("");
  const [credSaving, setCredSaving] = useState(false);
  const [credSaved, setCredSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then((d) => { setSettings(d); setCred((c) => ({ ...c, username: "" })); });
    fetch("/api/auth/me").then((r) => r.json()).then((d) => d.user && setCred((c) => ({ ...c, username: d.user.username })));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) });
    const data = await res.json();
    setSettings(data);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCred = async (e) => {
    e.preventDefault();
    setCredError("");
    setCredSaving(true);
    const res = await fetch("/api/auth/me", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cred) });
    setCredSaving(false);
    if (!res.ok) {
      const data = await res.json();
      setCredError(data.error || "Gagal menyimpan.");
      return;
    }
    setCred((c) => ({ ...c, currentPassword: "", password: "" }));
    setCredSaved(true);
    setTimeout(() => setCredSaved(false), 2500);
  };

  if (!settings) return null;
  const set = (key) => (e) => setSettings({ ...settings, [key]: e.target.value });

  return (
    <>
      <PageHeader eyebrow="Konfigurasi" title="Pengaturan" />

      <div className="grid gap-8 lg:grid-cols-2">
        <form onSubmit={handleSave} className="border border-line bg-white p-6">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-cobalt">Informasi Toko</p>
          <Field label="Nama Toko"><input value={settings.namaToko || ""} onChange={set("namaToko")} className={inputClass} /></Field>
          <Field label="Tagline"><input value={settings.tagline || ""} onChange={set("tagline")} className={inputClass} /></Field>
          <Field label="Deskripsi Singkat"><textarea rows={2} value={settings.deskripsi || ""} onChange={set("deskripsi")} className={inputClass} /></Field>
          <Field label="Nomor WhatsApp (format 62...)"><input value={settings.whatsapp || ""} onChange={set("whatsapp")} className={inputClass} /></Field>
          <Field label="Email"><input value={settings.email || ""} onChange={set("email")} className={inputClass} /></Field>
          <Field label="Alamat"><input value={settings.alamat || ""} onChange={set("alamat")} className={inputClass} /></Field>
          <Field label="Jam Operasional"><input value={settings.jamOperasional || ""} onChange={set("jamOperasional")} className={inputClass} /></Field>

          <p className="mb-5 mt-8 font-mono text-xs uppercase tracking-widest2 text-cobalt">Beranda</p>
          <Field label="Judul Hero"><input value={settings.heroTitle || ""} onChange={set("heroTitle")} className={inputClass} /></Field>
          <Field label="Subjudul Hero"><textarea rows={2} value={settings.heroSubtitle || ""} onChange={set("heroSubtitle")} className={inputClass} /></Field>
          <Field label="URL Gambar Hero"><input value={settings.heroImage || ""} onChange={set("heroImage")} className={inputClass} /></Field>

          <p className="mb-5 mt-8 font-mono text-xs uppercase tracking-widest2 text-cobalt">Tentang Kami</p>
          <Field label="Isi Tentang Kami"><textarea rows={5} value={settings.tentangKami || ""} onChange={set("tentangKami")} className={inputClass} /></Field>
          <Field label="URL Gambar Tentang Kami"><input value={settings.tentangImage || ""} onChange={set("tentangImage")} className={inputClass} /></Field>

          <button disabled={saving} className="mt-2 flex items-center justify-center gap-2 bg-cobalt px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-cobalt-2 disabled:opacity-60">
            {saved ? (<><Check size={16} /> Tersimpan</>) : saving ? "Menyimpan..." : "Simpan Pengaturan"}
          </button>
        </form>

        <form onSubmit={handleCred} className="h-fit border border-line bg-white p-6">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-cobalt">Akun Admin</p>
          <Field label="Username">
            <input value={cred.username} onChange={(e) => setCred({ ...cred, username: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Kata Sandi Saat Ini">
            <input required type="password" value={cred.currentPassword} onChange={(e) => setCred({ ...cred, currentPassword: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Kata Sandi Baru (kosongkan jika tidak diubah)">
            <input type="password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} className={inputClass} />
          </Field>
          {credError && <p className="mb-3 text-sm text-red-600">{credError}</p>}
          <button disabled={credSaving} className="flex items-center justify-center gap-2 bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-ink-2 disabled:opacity-60">
            {credSaved ? (<><Check size={16} /> Tersimpan</>) : credSaving ? "Menyimpan..." : "Ubah Akun"}
          </button>
        </form>
      </div>
    </>
  );
}
