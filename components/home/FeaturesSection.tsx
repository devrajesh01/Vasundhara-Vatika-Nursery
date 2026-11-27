import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CheckCircleIcon, PlayIcon } from "@/components/icons";

const features = [
  "We're Experienced Gardeners",
  "Gardening That Grows With You",
  "We Adapt to Your Needs",
  "Shaping Spaces Around You",
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="space-y-6">
          <SectionLabel>Care Features</SectionLabel>

          <h2 className="text-3xl leading-snug sm:text-4xl">
            We Want To Help You Grow
            <span className="block">Your Garden</span>
          </h2>

          <p className="text-sm leading-relaxed text-foreground/70 sm:text-base">
            We tailor every service to fit your space and needs. From the first
            seedling to a flourishing garden, we are here to help it grow.
          </p>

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

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-foreground/5">
            <Image
              src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi%20(2).png"
              alt="A gardener caring for a flower bed"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-emerald text-white shadow-lg shadow-brand-emerald/30 transition-transform hover:scale-110"
                aria-label="Watch our garden care video"
              >
                <PlayIcon size={24} className="text-white" />
              </button>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-3xl bg-brand-emerald/5" />

          <div className="absolute right-0 -top-6 text-brand-emerald/15 sm:-right-6">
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
