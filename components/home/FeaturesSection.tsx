import { SectionLabel } from "@/components/ui/SectionLabel";
import { CheckCircleIcon, PlayIcon, LeafIcon } from "@/components/icons";

const features = [
  "We're Experienced Gardeners",
  "Gardening That Grows With You",
  "We Adapt to Your Needs",
  "Shaping Spaces Around You",
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* ── Left: Content ── */}
        <div className="space-y-6">
          <SectionLabel>Core Features</SectionLabel>

          <h2 className="text-3xl leading-snug sm:text-4xl">
            We Want To Help You To Grow Plant
          </h2>

          <p className="text-sm leading-relaxed text-foreground/70 sm:text-base">
            We tailor every service to fit your unique needs and budget — no
            one-size-fits-all approach here. Every project is an opportunity to
            build lasting relationships through trust, transparency, and
            attention to detail.
          </p>

          {/* Feature checklist */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-sm font-medium text-foreground"
              >
                <CheckCircleIcon className="shrink-0 text-brand-emerald" size={20} />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Video / Image placeholder ── */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-emerald/20 via-brand-emerald/10 to-brand-forest/15 shadow-lg ring-1 ring-foreground/5">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <LeafIcon size={48} className="text-brand-emerald/30" />
              <p className="text-sm text-foreground/30">Video / Image</p>
            </div>

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-emerald text-white shadow-lg shadow-brand-emerald/30 transition-transform hover:scale-110"
                aria-label="Play video"
              >
                <PlayIcon size={24} className="text-white" />
              </button>
            </div>
          </div>

          {/* Decorative accent */}
          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-3xl bg-brand-emerald/5" />

          {/* Floating leaf decoration */}
          <div className="absolute -right-6 -top-6 text-brand-emerald/15">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <path
                d="M60 10C60 10 70 30 60 50C50 70 30 70 20 60C10 50 10 30 20 20C30 10 50 10 60 10Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
