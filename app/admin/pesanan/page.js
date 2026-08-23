"use client";

import { useEffect, useState } from "react";
import { Trash2, Eye } from "lucide-react";
import { PageHeader } from "@/components/admin/ui";
import Modal from "@/components/admin/Modal";
import { rupiah } from "@/lib/utils";

const STATUSES = ["Menunggu", "Diproses", "Selesai", "Dibatalkan"];

export default function AdminPesananPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);

  const load = () => {
    setLoading(true);
    fetch("/api/orders").then((r) => r.json()).then((d) => { setOrders(d); setLoading(false); });
  };
  useEffect(load, []);

  const updateStatus = async (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await fetch(`/api/orders/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
  };

  const handleDelete = async (o) => {
    if (!confirm(`Hapus pesanan ${o.kodePesanan}?`)) return;
    await fetch(`/api/orders/${o.id}`, { method: "DELETE" });
    load();
  };

  const statusColor = {
    Menunggu: "bg-amber/15 text-amber-700",
    Diproses: "bg-cobalt/10 text-cobalt",
    Selesai: "bg-green-50 text-green-700",
    Dibatalkan: "bg-red-50 text-red-600",
  };

  return (
    <>
      <PageHeader eyebrow="Transaksi" title="Pesanan" />

      <div className="overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line bg-steel-2/50 spec-row text-slate">
            <tr>
              <th className="px-4 py-3">Kode</th>
              <th className="px-4 py-3">Pelanggan</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-mono text-xs">{o.kodePesanan}</td>
                <td className="px-4 py-3">{o.nama}</td>
                <td className="px-4 py-3">{rupiah(o.total)}</td>
                <td className="px-4 py-3 text-slate">{new Date(o.tanggal).toLocaleDateString("id-ID")}</td>
                <td className="px-4 py-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    className={`px-2 py-1 text-xs font-medium outline-none ${statusColor[o.status] || "bg-steel-2"}`}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setDetail(o)} className="mr-3 text-slate hover:text-cobalt">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => handleDelete(o)} className="text-slate hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && orders.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate">Belum ada pesanan.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail ? `Pesanan ${detail.kodePesanan}` : ""}>
        {detail && (
          <div className="text-sm">
            <p><span className="text-slate">Nama:</span> {detail.nama}</p>
            <p className="mt-1"><span className="text-slate">Telepon:</span> {detail.telp}</p>
            <p className="mt-1"><span className="text-slate">Alamat:</span> {detail.alamat}</p>
            {detail.catatan && <p className="mt-1"><span className="text-slate">Catatan:</span> {detail.catatan}</p>}
            <div className="mt-4 divide-y divide-line border-y border-line">
              {detail.items.map((it, i) => (
                <div key={i} className="flex justify-between py-2">
                  <span>{it.nama} ({it.ukuran}) x{it.qty}</span>
                  <span>{rupiah(it.harga * it.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between font-display text-lg font-bold text-ink">
              <span>Total</span>
              <span>{rupiah(detail.total)}</span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
