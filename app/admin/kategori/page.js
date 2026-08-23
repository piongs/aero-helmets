"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { PageHeader, Field, inputClass } from "@/components/admin/ui";
import Modal from "@/components/admin/Modal";

const emptyForm = { nama: "", icon: "shield", deskripsi: "", image: "" };

export default function AdminKategoriPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    fetch("/api/categories").then((r) => r.json()).then((d) => { setCategories(d); setLoading(false); });
  };
  useEffect(load, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setError(""); setModal(true); };
  const openEdit = (c) => { setEditing(c); setForm({ nama: c.nama, icon: c.icon, deskripsi: c.deskripsi, image: c.image }); setError(""); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const url = editing ? `/api/categories/${editing.id}` : "/api/categories";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    setModal(false);
    load();
  };

  const handleDelete = async (c) => {
    if (!confirm(`Hapus kategori "${c.nama}"?`)) return;
    const res = await fetch(`/api/categories/${c.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      alert(data.error || "Gagal menghapus kategori.");
      return;
    }
    load();
  };

  return (
    <>
      <PageHeader
        eyebrow="Katalog"
        title="Kategori"
        action={
          <button onClick={openCreate} className="flex items-center gap-2 bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-2">
            <Plus size={16} /> Tambah Kategori
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.id} className="border border-line bg-white">
            <div className="relative h-32 w-full bg-ink-2">
              {c.image && <Image src={c.image} alt={c.nama} fill className="object-cover" />}
            </div>
            <div className="p-4">
              <p className="font-display text-lg font-semibold text-ink">{c.nama}</p>
              <p className="mt-1 line-clamp-2 text-sm text-slate">{c.deskripsi}</p>
              <div className="mt-3 flex gap-3">
                <button onClick={() => openEdit(c)} className="flex items-center gap-1.5 text-sm text-slate hover:text-cobalt">
                  <Pencil size={14} /> Edit
                </button>
                <button onClick={() => handleDelete(c)} className="flex items-center gap-1.5 text-sm text-slate hover:text-red-600">
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
        {!loading && categories.length === 0 && <p className="text-slate">Belum ada kategori.</p>}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Kategori" : "Tambah Kategori"}>
        <form onSubmit={handleSave}>
          <Field label="Nama Kategori">
            <input required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Deskripsi">
            <textarea rows={3} value={form.deskripsi} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} className={inputClass} />
          </Field>
          <Field label="URL Gambar">
            <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." className={inputClass} />
          </Field>
          {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
          <button disabled={saving} className="mt-2 w-full bg-cobalt py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-cobalt-2 disabled:opacity-60">
            {saving ? "Menyimpan..." : "Simpan Kategori"}
          </button>
        </form>
      </Modal>
    </>
  );
}
