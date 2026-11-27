import Image from "next/image";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SproutIcon, DropletIcon, FlowerIcon, TreeIcon } from "@/components/icons";

const services = [
  {
    icon: <SproutIcon size={28} />,
    title: "Lawn Maintenance",
    description: "Seasonal lawn care and tidy garden maintenance for healthy green spaces.",
  },
  {
    icon: <DropletIcon size={28} />,
    title: "Watering & Irrigation",
    description: "Watering systems designed to keep every plant thriving with less waste.",
  },
  {
    icon: <FlowerIcon size={28} />,
    title: "Yard & Garden Decor",
    description: "Thoughtful planting and outdoor details that make your garden feel like home.",
  },
  {
    icon: <TreeIcon size={28} />,
    title: "Plant Stands & Trays",
    description: "Beautiful stands and planters to bring greenery into every corner.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative isolate overflow-hidden bg-background pb-16 pt-16 sm:pb-20 lg:pb-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[390px] overflow-hidden">
        <Image
          src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
            Services of Gardening
          </p>
          <h2 className="mt-3 text-3xl leading-snug text-white sm:text-4xl">
            The Best Choice For Your Garden
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Everything you need to create and care for a greener space.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="h-2 w-6 rounded-full bg-brand-emerald" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
          <span className="h-2 w-2 rounded-full bg-foreground/15" />
        </div>
      </div>
    </section>
  );
}
