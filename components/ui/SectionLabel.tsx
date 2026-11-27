import { type ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  tone?: "default" | "inverse";
};

export function SectionLabel({ children, tone = "default" }: SectionLabelProps) {
  const color =
    tone === "inverse" ? "text-white/85" : "text-brand-emerald";
  const lineColor =
    tone === "inverse" ? "bg-white/60" : "bg-brand-emerald";

  return (
    <span
      className={`inline-flex items-center gap-2 font-heading text-sm font-semibold tracking-wide ${color}`}
    >
      <span className={`inline-block h-px w-5 ${lineColor}`} />
      {children}
      <span className={`inline-block h-px w-5 ${lineColor}`} />
    </span>
  );
}
