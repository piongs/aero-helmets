"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, ClipboardList, Mail, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/admin/ui";
import { rupiah } from "@/lib/utils";

export default function DashboardPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/messages").then((r) => r.json()),
    ]).then(([p, o, m]) => {
      setProducts(p);
      setOrders(o);
      setMessages(m);
      setLoading(false);
    });
  }, []);

  const revenue = orders.filter((o) => o.status === "Selesai").reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "Menunggu" || o.status === "Diproses").length;
  const unread = messages.filter((m) => !m.dibaca).length;

  const stats = [
    { label: "Total Produk", value: products.length, icon: Package, href: "/admin/produk" },
    { label: "Pesanan Aktif", value: pending, icon: ClipboardList, href: "/admin/pesanan" },
    { label: "Pesan Belum Dibaca", value: unread, icon: Mail, href: "/admin/pesan" },
    { label: "Pendapatan Selesai", value: rupiah(revenue), icon: TrendingUp, href: "/admin/pesanan" },
  ];

  return (
    <>
      <PageHeader eyebrow="Ringkasan" title="Dashboard" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="border border-line bg-white p-5 transition-colors hover:border-cobalt">
            <Icon size={20} className="text-cobalt" strokeWidth={1.7} />
            <p className="mt-4 spec-row text-slate">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">{loading ? "…" : value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest2 text-slate">Pesanan Terbaru</p>
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-line bg-steel-2/50 spec-row text-slate">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="px-4 py-3 font-mono text-xs">{o.kodePesanan}</td>
                  <td className="px-4 py-3">{o.nama}</td>
                  <td className="px-4 py-3">{rupiah(o.total)}</td>
                  <td className="px-4 py-3">
                    <span className="bg-steel-2 px-2 py-1 text-xs font-medium">{o.status}</span>
                  </td>
                </tr>
              ))}
              {!loading && orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate">
                    Belum ada pesanan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
