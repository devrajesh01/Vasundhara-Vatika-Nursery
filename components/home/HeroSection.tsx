import { Button } from "@/components/ui/Button";
import { DoubleLeafIcon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-forest via-brand-forest to-brand-emerald/90">
      {/* Decorative background pattern */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large faded leaf top-right */}
        <div className="absolute -right-16 -top-16 h-80 w-80 rounded-full bg-white/[0.03]" />
        <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-white/[0.03]" />
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center lg:min-h-[600px] lg:px-8">
        {/* Leaf ornament */}
        <DoubleLeafIcon size={42} className="mb-4 text-brand-emerald/80 drop-shadow" />

        {/* Sub-heading */}
        <p className="mb-3 text-sm font-medium tracking-widest text-white/70 uppercase">
          Beautiful Gardening
        </p>

        {/* Main heading */}
        <h1 className="mx-auto max-w-2xl text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
          Planet - Friendly{" "}
          <span className="block">Gardening</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/70">
          Transforming spaces with lush greenery, sustainable landscaping, and
          nature-inspired living — one garden at a time.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="#services" className="bg-brand-emerald hover:bg-white hover:text-brand-forest">
            Explore More
          </Button>
          <Button variant="outline" size="lg" href="#about">
            How It Works
          </Button>
        </div>

        {/* Stats ribbon */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 border-t border-white/10 pt-8 text-center lg:gap-16">
          {[
            { value: "15+", label: "Years Experience" },
            { value: "2,500+", label: "Plants Delivered" },
            { value: "800+", label: "Happy Clients" },
            { value: "50+", label: "Garden Projects" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold text-white font-heading">
                {stat.value}
              </p>
              <p className="mt-1 text-xs tracking-wide text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
