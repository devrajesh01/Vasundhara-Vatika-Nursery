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
      className={`group flex flex-col items-center rounded-2xl p-8 text-center transition-all duration-300 ${highlighted
          ? "bg-brand-emerald text-white shadow-lg shadow-brand-emerald/20"
          : "bg-card text-foreground shadow-sm ring-1 ring-foreground/5 hover:shadow-md hover:ring-brand-emerald/20"
        }`}
    >
      <div
        className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full ${highlighted ? "bg-white/20" : "bg-brand-emerald/10"
          }`}
      >
        <div
          className={
            highlighted
              ? "text-white"
              : "text-brand-emerald"
          }
        >
          {icon}
        </div>
      </div>
      <h3
        className={`mb-3 text-lg ${highlighted ? "text-white" : "text-foreground"
          }`}
      >
        {title}
      </h3>
      <p
        className={`mb-5 text-sm leading-relaxed ${highlighted ? "text-white/80" : "text-foreground/60"
          }`}
      >
        {description}
      </p>
      <a
        href="#"
        className={`mt-auto inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${highlighted
            ? "text-white hover:text-white/80"
            : "text-brand-emerald hover:text-brand-forest"
          }`}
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
