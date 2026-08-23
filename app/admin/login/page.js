"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error || "Login gagal.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5 text-white">
      <div className="absolute inset-0 bg-blueprint-grid opacity-60" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <span className="flex h-12 w-12 items-center justify-center border border-amber/70">
            <span className="font-display text-2xl font-bold text-amber">A</span>
          </span>
          <p className="mt-4 font-display text-xl font-bold tracking-wide">
            AERO<span className="text-cobalt">/</span>HELMETS
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-widest2 text-white/40">Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="border border-white/10 bg-ink-2 p-7">
          <div className="mb-4">
            <label className="mb-1.5 block font-mono text-xs uppercase tracking-widest2 text-white/40">
              Username
            </label>
            <input
              required
              autoFocus
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
            />
          </div>
          <div className="mb-6">
            <label className="mb-1.5 block font-mono text-xs uppercase tracking-widest2 text-white/40">
              Kata Sandi
            </label>
            <input
              required
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-cobalt"
            />
          </div>
          {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-cobalt py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-cobalt-2 disabled:opacity-60"
          >
            <Lock size={15} /> {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>
        <p className="mt-5 text-center font-mono text-[11px] text-white/30">
          Default: admin / admin123
        </p>
      </div>
    </div>
  );
}
