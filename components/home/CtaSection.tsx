import { Button } from "@/components/ui/Button";
import { DoubleLeafIcon } from "@/components/icons";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-brand-forest py-16 lg:py-20">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/[0.03]" />
        <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-white/[0.03]" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center lg:px-8">
        <DoubleLeafIcon size={36} className="mb-4 text-brand-emerald/60" />

        <h2 className="text-3xl leading-snug text-white sm:text-4xl">
          Ready To Transform Your Space?
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70">
          Get in touch with our expert team today for a free consultation. Let us
          help you design the garden of your dreams.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button
            variant="terracotta"
            size="lg"
            href="#contact"
          >
            Get Free Quote
          </Button>
          <Button variant="outline" size="lg" href="tel:+919876543210">
            Call Us Now
          </Button>
        </div>
      </div>
    </section>
  );
}
