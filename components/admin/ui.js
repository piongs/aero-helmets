export function PageHeader({ eyebrow, title, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        {eyebrow && <p className="font-mono text-xs uppercase tracking-widest2 text-cobalt">{eyebrow}</p>}
        <h1 className="mt-1 font-display text-2xl font-bold text-ink md:text-3xl">{title}</h1>
      </div>
      {action}
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="mb-1.5 block font-mono text-xs uppercase tracking-widest2 text-slate">{label}</label>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-cobalt";
