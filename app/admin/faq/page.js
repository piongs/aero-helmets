"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { PageHeader, Field, inputClass } from "@/components/admin/ui";
import Modal from "@/components/admin/Modal";

const emptyForm = { pertanyaan: "", jawaban: "", kategori: "Umum" };

export default function AdminFaqPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    fetch("/api/faqs").then((r) => r.json()).then((d) => { setFaqs(d); setLoading(false); });
  };
  useEffect(load, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setModal(true); };
  const openEdit = (f) => { setEditing(f); setForm({ pertanyaan: f.pertanyaan, jawaban: f.jawaban, kategori: f.kategori }); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const url = editing ? `/api/faqs/${editing.id}` : "/api/faqs";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    setModal(false);
    load();
  };

  const handleDelete = async (f) => {
    if (!confirm("Hapus FAQ ini?")) return;
    await fetch(`/api/faqs/${f.id}`, { method: "DELETE" });
    load();
  };

  return (
    <>
      <PageHeader
        eyebrow="Bantuan"
        title="FAQ"
        action={
          <button onClick={openCreate} className="flex items-center gap-2 bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-2">
            <Plus size={16} /> Tambah FAQ
          </button>
        }
      />

      <div className="divide-y divide-line border-y border-line bg-white">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start justify-between gap-4 p-5">
            <div>
              <p className="spec-row text-cobalt">{f.kategori}</p>
              <p className="mt-1 font-display text-base font-semibold text-ink">{f.pertanyaan}</p>
              <p className="mt-1 text-sm text-slate">{f.jawaban}</p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button onClick={() => openEdit(f)} className="text-slate hover:text-cobalt"><Pencil size={16} /></button>
              <button onClick={() => handleDelete(f)} className="text-slate hover:text-red-600"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
        {!loading && faqs.length === 0 && <p className="p-8 text-center text-slate">Belum ada FAQ.</p>}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? "Edit FAQ" : "Tambah FAQ"}>
        <form onSubmit={handleSave}>
          <Field label="Pertanyaan">
            <input required value={form.pertanyaan} onChange={(e) => setForm({ ...form, pertanyaan: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Jawaban">
            <textarea required rows={4} value={form.jawaban} onChange={(e) => setForm({ ...form, jawaban: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Kategori">
            <input value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })} className={inputClass} />
          </Field>
          <button disabled={saving} className="mt-2 w-full bg-cobalt py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-cobalt-2 disabled:opacity-60">
            {saving ? "Menyimpan..." : "Simpan FAQ"}
          </button>
        </form>
      </Modal>
    </>
  );
}
