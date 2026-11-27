"use client";

import Image from "next/image";
import { type FormEvent } from "react";

export function NewsletterSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string") {
      throw new Error("Newsletter email input is missing.");
    }

    const subject = encodeURIComponent("Garden newsletter signup");
    const body = encodeURIComponent(
      `Please add ${email} to the Vasundhara Vatika newsletter.`,
    );
    window.location.href = `mailto:hello@vasundharavatika.in?subject=${subject}&body=${body}`;
  }

  return (
    <section
      aria-labelledby="newsletter-title"
      className="relative z-10 -mb-14 -mt-12 w-full overflow-visible"
    >
      <div className="relative isolate min-h-[430px] overflow-visible bg-brand-forest md:min-h-[330px]">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-forest/65 via-brand-forest/85 to-brand-forest/95" />
        </div>

        <div className="mx-auto grid min-h-[430px] max-w-7xl items-center gap-1 px-5 py-5 sm:px-8 md:min-h-[330px] md:grid-cols-[0.9fr_1.1fr] md:gap-5 md:px-12 md:py-0">
          <div
            aria-hidden="true"
            className="relative h-[170px] md:h-[330px]"
          >
            <Image
              src="/home/newsletterimage-transparent.png"
              alt=""
              width={1752}
              height={2336}
              sizes="(max-width: 768px) 160px, 360px"
              className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 object-contain brightness-125 drop-shadow-md md:-top-[20%] md:h-[120%]"
            />
          </div>

          <div className="relative z-10 text-center text-white md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
              The Garden Note
            </p>
            <h2
              id="newsletter-title"
              className="mt-2 text-2xl leading-tight text-white sm:text-3xl"
            >
              A little more green in your inbox.
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-white/75 md:mx-0">
              Get seasonal plant tips and simple ideas to help your garden grow.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-5 flex max-w-lg rounded-full bg-white p-1.5 shadow-md md:mx-0"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Your email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                required
                className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-foreground/45"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brand-emerald px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-xs text-white/65">
              Opens your email app to complete your signup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
