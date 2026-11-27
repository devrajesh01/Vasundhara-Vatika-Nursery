import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { CheckCircleIcon, DoubleLeafIcon } from "@/components/icons";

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
    <section id="about" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="relative mx-auto h-[360px] w-full max-w-lg sm:h-[430px]">
          <div className="absolute left-0 top-2 h-[78%] w-[42%] overflow-hidden rounded-t-[48%] rounded-b-2xl shadow-lg">
            <Image
              src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi%20(2).png"
              alt="A gardener watering a colorful garden"
              fill
              sizes="(max-width: 1024px) 40vw, 20vw"
              className="object-cover object-[35%_center]"
            />
          </div>
          <div className="absolute right-0 top-0 h-[78%] w-[42%] overflow-hidden rounded-t-[48%] rounded-b-2xl shadow-lg">
            <Image
              src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi.png"
              alt="Young plants growing in a nursery"
              fill
              sizes="(max-width: 1024px) 40vw, 20vw"
              className="object-cover object-[35%_center]"
            />
          </div>
          <div className="absolute left-[29%] top-[23%] z-10 h-[52%] w-[42%] overflow-hidden rounded-full border-[6px] border-background shadow-xl">
            <Image
              src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi%20(1).png"
              alt="A gardener holding a potted plant"
              fill
              sizes="(max-width: 1024px) 38vw, 19vw"
              className="object-cover object-[48%_center]"
            />
          </div>
          <div className="absolute bottom-1 right-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-background bg-brand-emerald text-center text-white shadow-lg sm:h-24 sm:w-24">
            <DoubleLeafIcon size={23} />
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider">
              Since 2010
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <SectionLabel>About Gardening</SectionLabel>

          <h2 className="text-3xl leading-snug sm:text-4xl">
            We&rsquo;ll Help You Create Your Dream Garden
          </h2>

          <p className="text-sm leading-relaxed text-foreground/70 sm:text-base">
            Backed by decades of hands-on experience, our skilled team delivers
            personalized landscaping solutions that combine beauty, functionality,
            and long-lasting value. Let us elevate your surroundings with
            confidence and care.
          </p>

          <div className="rounded-2xl border border-brand-emerald/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <CheckCircleIcon
                    size={16}
                    className="shrink-0 text-brand-emerald"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <Button variant="primary" href="#contact" className="rounded-full px-7">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
