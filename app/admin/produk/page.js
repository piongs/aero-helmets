"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { PageHeader, Field, inputClass } from "@/components/admin/ui";
import Modal from "@/components/admin/Modal";
import { rupiah } from "@/lib/utils";

const emptyForm = {
  nama: "", kategoriId: "", tipe: "Full Face", harga: "", stok: "", status: "Tersedia",
  unggulan: false, badge: "", ukuran: "S,M,L,XL", sertifikasi: "", berat: "", material: "",
  deskripsi: "", image: "", gallery: "",
};

export default function AdminProdukPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]).then(([p, c]) => {
      setProducts(p);
      setCategories(c);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModal(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      nama: p.nama, kategoriId: p.kategoriId, tipe: p.tipe, harga: p.harga, stok: p.stok,
      status: p.status, unggulan: p.unggulan, badge: p.badge || "",
      ukuran: (p.ukuran || []).join(","), sertifikasi: p.sertifikasi || "", berat: p.berat || "",
      material: p.material || "", deskripsi: p.deskripsi || "", image: p.image || "",
      gallery: (p.gallery || []).join(","),
    });
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      harga: Number(form.harga) || 0,
      stok: Number(form.stok) || 0,
      ukuran: form.ukuran.split(",").map((s) => s.trim()).filter(Boolean),
      gallery: form.gallery.split(",").map((s) => s.trim()).filter(Boolean),
    };
    const url = editing ? `/api/products/${editing.id}` : "/api/products";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false);
    setModal(false);
    load();
  };

  const handleDelete = async (p) => {
    if (!confirm(`Hapus produk "${p.nama}"?`)) return;
    await fetch(`/api/products/${p.id}`, { method: "DELETE" });
    load();
  };

  const filtered = products.filter((p) => p.nama.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        eyebrow="Katalog"
        title="Produk"
        action={
          <button onClick={openCreate} className="flex items-center gap-2 bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-2">
            <Plus size={16} /> Tambah Produk
          </button>
        }
      />

      <div className="relative mb-5 max-w-sm">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari produk..."
          className="w-full border border-line bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-cobalt"
        />
      </div>

      <div className="overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-steel-2/50 spec-row text-slate">
            <tr>
              <th className="px-4 py-3">Produk</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Harga</th>
              <th className="px-4 py-3">Stok</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="flex items-center gap-3 px-4 py-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-ink-2">
                    {p.image && <Image src={p.image} alt="" fill className="object-cover" />}
                  </div>
                  <span className="font-medium text-ink">{p.nama}</span>
                </td>
                <td className="px-4 py-3 text-slate">
                  {categories.find((c) => c.id === p.kategoriId)?.nama || "-"}
                </td>
                <td className="px-4 py-3">{rupiah(p.harga)}</td>
                <td className="px-4 py-3">{p.stok}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs font-medium ${p.status === "Habis" ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => openEdit(p)} className="mr-3 text-slate hover:text-cobalt">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(p)} className="text-slate hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate">
                  Tidak ada produk.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Produk" : "Tambah Produk"} wide>
        <form onSubmit={handleSave}>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field label="Nama Produk">
              <input required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Kategori">
              <select required value={form.kategoriId} onChange={(e) => setForm({ ...form, kategoriId: e.target.value })} className={inputClass}>
                <option value="">Pilih kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.nama}</option>
                ))}
              </select>
            </Field>
            <Field label="Tipe">
              <input value={form.tipe} onChange={(e) => setForm({ ...form, tipe: e.target.value })} placeholder="Full Face / Half Face / Modular" className={inputClass} />
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputClass}>
                <option>Tersedia</option>
                <option>Habis</option>
              </select>
            </Field>
            <Field label="Harga (Rp)">
              <input required type="number" value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Stok">
              <input required type="number" value={form.stok} onChange={(e) => setForm({ ...form, stok: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Ukuran (pisahkan koma)">
              <input value={form.ukuran} onChange={(e) => setForm({ ...form, ukuran: e.target.value })} placeholder="S,M,L,XL" className={inputClass} />
            </Field>
            <Field label="Badge (opsional)">
              <input value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} placeholder="New / Hot" className={inputClass} />
            </Field>
            <Field label="Sertifikasi">
              <input value={form.sertifikasi} onChange={(e) => setForm({ ...form, sertifikasi: e.target.value })} placeholder="SNI, DOT, ECE 22.06" className={inputClass} />
            </Field>
            <Field label="Berat">
              <input value={form.berat} onChange={(e) => setForm({ ...form, berat: e.target.value })} placeholder="1350 gram" className={inputClass} />
            </Field>
            <Field label="Material">
              <input value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Unggulan">
              <select value={String(form.unggulan)} onChange={(e) => setForm({ ...form, unggulan: e.target.value === "true" })} className={inputClass}>
                <option value="false">Tidak</option>
                <option value="true">Ya</option>
              </select>
            </Field>
          </div>
          <Field label="URL Gambar Utama">
            <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." className={inputClass} />
          </Field>
          <Field label="Galeri Tambahan (URL, pisahkan koma)">
            <input value={form.gallery} onChange={(e) => setForm({ ...form, gallery: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Deskripsi">
            <textarea rows={3} value={form.deskripsi} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} className={inputClass} />
          </Field>

          <button disabled={saving} className="mt-2 w-full bg-cobalt py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-cobalt-2 disabled:opacity-60">
            {saving ? "Menyimpan..." : "Simpan Produk"}
          </button>
        </form>
      </Modal>
    </>
  );
}
