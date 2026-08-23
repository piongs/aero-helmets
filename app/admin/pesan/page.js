"use client";

import { useEffect, useState } from "react";
import { Trash2, Mail, MailOpen } from "lucide-react";
import { PageHeader } from "@/components/admin/ui";

export default function AdminPesanPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/messages").then((r) => r.json()).then((d) => { setMessages(d); setLoading(false); });
  };
  useEffect(load, []);

  const toggleRead = async (m) => {
    setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, dibaca: x.dibaca ? 0 : 1 } : x)));
    await fetch(`/api/messages/${m.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dibaca: !m.dibaca }) });
  };

  const handleDelete = async (m) => {
    if (!confirm("Hapus pesan ini?")) return;
    await fetch(`/api/messages/${m.id}`, { method: "DELETE" });
    load();
  };

  return (
    <>
      <PageHeader eyebrow="Komunikasi" title="Pesan Masuk" />

      <div className="divide-y divide-line border-y border-line bg-white">
        {messages.map((m) => (
          <div key={m.id} className={`flex items-start justify-between gap-4 p-5 ${!m.dibaca ? "bg-cobalt/[0.03]" : ""}`}>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-display text-base font-semibold text-ink">{m.nama}</p>
                {!m.dibaca && <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />}
              </div>
              <p className="mt-0.5 text-xs text-slate">{m.email} {m.telp && `· ${m.telp}`}</p>
              <p className="mt-2 text-sm text-ink">{m.pesan}</p>
              <p className="mt-2 font-mono text-[11px] text-slate">{new Date(m.dibuat).toLocaleString("id-ID")}</p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button onClick={() => toggleRead(m)} className="text-slate hover:text-cobalt" title="Tandai dibaca/belum">
                {m.dibaca ? <MailOpen size={16} /> : <Mail size={16} />}
              </button>
              <button onClick={() => handleDelete(m)} className="text-slate hover:text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {!loading && messages.length === 0 && <p className="p-8 text-center text-slate">Belum ada pesan masuk.</p>}
      </div>
    </>
  );
}
