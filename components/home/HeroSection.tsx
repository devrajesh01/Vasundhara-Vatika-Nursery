import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DoubleLeafIcon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[570px] items-center justify-center overflow-hidden bg-brand-forest md:min-h-[620px]">
      <Image
        src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-brand-forest/75" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-20 pt-24 text-center sm:pb-24">
        <DoubleLeafIcon size={42} className="mb-3 text-white drop-shadow" />
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/80 sm:text-sm">
          Beautiful Gardening
        </p>
        <h1 className="max-w-3xl text-4xl leading-[1.08] text-white drop-shadow sm:text-5xl md:text-6xl lg:text-7xl">
          Planet - Friendly
          <span className="block">Gardening</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
          Bring your outdoor spaces to life with thoughtful landscaping and
          greener, more beautiful gardens.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            href="#services"
            className="rounded-full px-7"
          >
            Explore More
          </Button>
          <Button
            variant="outline"
            size="md"
            href="#about"
            className="rounded-full px-7"
          >
            How It Works
          </Button>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-16">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="hero-scallops"
              width="128"
              height="96"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 56 C22 56 26 20 64 20 C102 20 106 56 128 56 L128 96 L0 96 Z"
                fill="#FAF9F5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-scallops)" />
        </svg>
      </div>
    </section>
  );
}
