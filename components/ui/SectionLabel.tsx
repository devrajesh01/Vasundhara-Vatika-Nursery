export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold tracking-wide text-brand-emerald">
      <span className="inline-block h-px w-5 bg-brand-emerald" />
      {children}
      <span className="inline-block h-px w-5 bg-brand-emerald" />
    </span>
  );
}
