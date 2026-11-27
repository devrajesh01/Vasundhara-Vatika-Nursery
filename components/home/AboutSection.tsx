import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon, LeafIcon } from "@/components/icons";

const highlights = [
  "House Landscape",
  "Rooftop Gardening",
  "Lawn Mowing & Cleaning",
  "Indoor Plantation",
  "Green House Nursery",
  "Vegetable Gardening",
];

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* ── Left: Image Composition ── */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Main image placeholder */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-emerald/20 via-brand-emerald/10 to-brand-forest/10 shadow-lg ring-1 ring-foreground/5">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
              <LeafIcon size={48} className="text-brand-emerald/40" />
              <p className="text-sm text-foreground/40">Garden Image</p>
            </div>
            {/* Decorative rounded border */}
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-brand-emerald/20" />
          </div>

          {/* Circular overlay image */}
          <div className="absolute -bottom-6 -right-2 h-32 w-32 overflow-hidden rounded-full border-4 border-background bg-gradient-to-br from-brand-emerald/30 to-brand-forest/20 shadow-lg sm:h-40 sm:w-40 lg:-right-6">
            <div className="flex h-full w-full items-center justify-center">
              <div className="text-center">
                <LeafIcon size={28} className="mx-auto text-brand-emerald/50" />
                <p className="mt-1 text-[10px] font-medium text-foreground/40">
                  Since 2010
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Content ── */}
        <div className="space-y-6">
          <SectionLabel>About Vasundhara Vatika</SectionLabel>

          <h2 className="text-3xl leading-snug sm:text-4xl">
            We&rsquo;ll Help You Create Your Dream Garden
          </h2>

          <p className="text-sm leading-relaxed text-foreground/70 sm:text-base">
            Backed by decades of hands-on experience, our skilled team delivers
            personalized landscaping solutions that combine beauty, functionality,
            and long-lasting value. Let us elevate your surroundings with
            confidence and care.
          </p>

          {/* Highlight grid */}
          <div className="rounded-xl border border-foreground/5 bg-card p-5 shadow-sm">
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <ChevronRightIcon
                    size={14}
                    className="shrink-0 text-brand-terracotta"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <Button variant="primary" href="#contact">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
