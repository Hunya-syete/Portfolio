import { ReactNode } from 'react';

export function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-900/40">
      <h2 className="mb-4 text-xl font-semibold text-brand">{title}</h2>
      {children}
    </section>
  );
}
