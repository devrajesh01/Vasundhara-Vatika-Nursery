import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SproutIcon, DropletIcon, FlowerIcon, TreeIcon } from "@/components/icons";

const services = [
  {
    icon: <SproutIcon size={28} />,
    title: "Lawn Maintenance",
    description:
      "Expert lawn care with regular mowing, edging, fertilization, and seasonal treatments to keep your green spaces pristine year-round.",
  },
  {
    icon: <DropletIcon size={28} />,
    title: "Watering & Irrigation",
    description:
      "Smart irrigation design and installation — from drip systems to sprinklers — ensuring every plant gets the right amount of water efficiently.",
    highlighted: true,
  },
  {
    icon: <FlowerIcon size={28} />,
    title: "Yard & Garden Decor",
    description:
      "Transform your outdoor space with curated planters, decorative stones, garden art, and landscape lighting for a stunning visual appeal.",
  },
  {
    icon: <TreeIcon size={28} />,
    title: "Plant Stands & Trays",
    description:
      "Browse our collection of handcrafted wooden and metal plant stands, decorative trays, and display solutions for indoor & outdoor settings.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* ── Heading ── */}
        <div className="mx-auto mb-14 max-w-xl text-center">
          <SectionLabel>Services of Gardening</SectionLabel>
          <h2 className="mt-3 text-3xl leading-snug sm:text-4xl">
            The Best Choice For Your Business
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/60">
            From residential gardens to commercial landscapes, our comprehensive
            services cover everything you need for a thriving green space.
          </p>
        </div>

        {/* ── Cards Grid ── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        {/* ── Dots indicator ── */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-emerald" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        </div>
      </div>
    </section>
  );
}
