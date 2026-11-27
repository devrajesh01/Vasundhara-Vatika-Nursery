interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
}

export function ServiceCard({
  icon,
  title,
  description,
  highlighted = false,
}: ServiceCardProps) {
  return (
    <article
      className={`group flex min-h-64 flex-col items-start rounded-xl border-b-[3px] border-brand-emerald p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        highlighted ? "bg-brand-emerald/[0.04]" : "bg-card"
      }`}
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
          highlighted ? "bg-brand-emerald text-white" : "bg-brand-emerald/10 text-brand-emerald"
        }`}
      >
        {icon}
      </div>
      <h3 className="mb-2 text-base">{title}</h3>
      <p className="mb-5 text-xs leading-relaxed text-foreground/60 sm:text-sm">
        {description}
      </p>
      <a
        href="#"
        className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand-emerald transition-colors hover:text-brand-forest sm:text-sm"
      >
        Read More
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16l4-4-4-4" />
          <path d="M8 12h8" />
        </svg>
      </a>
    </article>
  );
}
