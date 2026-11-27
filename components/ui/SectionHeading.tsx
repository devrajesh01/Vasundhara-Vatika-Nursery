import { type ReactNode } from "react";
import { DoubleLeafIcon } from "@/components/icons";
import { SectionLabel } from "@/components/ui/SectionLabel";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  leaf?: "left" | "right" | "none";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  leaf = "none",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const inverse = tone === "inverse";
  const leafPosition =
    leaf === "left" ? "-left-5 sm:-left-9" : "-right-5 sm:-right-9";

  return (
    <div
      className={`relative ${centered ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      {leaf !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-6 hidden sm:block ${leafPosition} ${
            inverse ? "text-white/10" : "text-brand-emerald/10"
          }`}
        >
          <DoubleLeafIcon size={68} className="-rotate-12" />
        </div>
      )}

      <div className="relative">
        <SectionLabel tone={tone}>{eyebrow}</SectionLabel>
        <h2
          className={`mt-3 text-3xl leading-snug sm:text-4xl ${
            inverse ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>
        <p
          className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${
            centered ? "mx-auto" : ""
          } ${inverse ? "text-white/75" : "text-foreground/70"}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
