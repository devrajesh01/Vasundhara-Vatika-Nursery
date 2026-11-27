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
      className="relative z-10 mx-auto -mb-14 -mt-12 max-w-7xl px-4 sm:px-8"
    >
      <div className="relative isolate overflow-visible rounded-[28px] shadow-xl">
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-[28px] bg-brand-forest">
          <Image
            src="/home/Gemini_Generated_Image_7uhihr7uhihr7uhi.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-forest/65 via-brand-forest/90 to-brand-forest/95" />
        </div>

        <div className="grid items-center gap-1 px-5 pb-6 pt-2 sm:px-8 md:min-h-[280px] md:grid-cols-[0.85fr_1.15fr] md:gap-5 md:px-12 md:py-5">
          <div
            aria-hidden="true"
            className="relative flex h-36 items-center justify-center md:h-[280px]"
          >
            <PottedPlantIllustration className="absolute top-0 h-40 w-40 drop-shadow-2xl md:-top-12 md:h-[340px] md:w-[340px]" />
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

function PottedPlantIllustration({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="newsletter-leaf" x1="86" y1="85" x2="263" y2="235">
          <stop stopColor="#B9E66A" />
          <stop offset="0.5" stopColor="#45B95C" />
          <stop offset="1" stopColor="#087345" />
        </linearGradient>
        <linearGradient id="newsletter-leaf-light" x1="137" y1="66" x2="249" y2="201">
          <stop stopColor="#E0F59A" />
          <stop offset="1" stopColor="#2C9B50" />
        </linearGradient>
        <linearGradient id="newsletter-pot" x1="110" y1="226" x2="252" y2="321">
          <stop stopColor="#E99865" />
          <stop offset="0.55" stopColor="#C96C43" />
          <stop offset="1" stopColor="#99452F" />
        </linearGradient>
        <linearGradient id="newsletter-pot-side" x1="180" y1="236" x2="235" y2="304">
          <stop stopColor="#B85B3A" />
          <stop offset="1" stopColor="#803B2D" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="326" rx="103" ry="17" fill="#062F24" fillOpacity=".42" />

      <path d="M177 236C171 190 153 146 117 117" stroke="#62A743" strokeWidth="8" strokeLinecap="round" />
      <path d="M181 238C186 176 215 128 256 105" stroke="#5E9E3D" strokeWidth="8" strokeLinecap="round" />
      <path d="M179 236C178 174 181 121 179 78" stroke="#77AE45" strokeWidth="8" strokeLinecap="round" />
      <path d="M174 226C151 185 116 165 82 164" stroke="#6DA843" strokeWidth="7" strokeLinecap="round" />
      <path d="M187 228C210 187 247 173 280 178" stroke="#6DA843" strokeWidth="7" strokeLinecap="round" />

      <path d="M176 154C134 152 98 126 91 89C130 73 177 88 189 123C194 138 187 149 176 154Z" fill="url(#newsletter-leaf)" />
      <path d="M184 151C182 111 208 75 248 69C270 107 255 147 220 162C205 168 192 162 184 151Z" fill="url(#newsletter-leaf-light)" />
      <path d="M176 213C144 226 103 216 82 187C104 153 147 145 177 165C190 174 188 199 176 213Z" fill="url(#newsletter-leaf-light)" />
      <path d="M188 216C211 181 253 164 287 177C286 220 253 247 216 240C199 237 190 228 188 216Z" fill="url(#newsletter-leaf)" />
      <path d="M179 133C152 115 128 103 105 93M193 139C210 113 229 94 247 77M163 190C136 177 111 174 88 181M208 210C231 192 255 184 281 181" stroke="#E1F49A" strokeOpacity=".65" strokeWidth="3" strokeLinecap="round" />

      <path d="M111 224H249L234 301C232 313 210 322 180 322C150 322 128 313 126 301L111 224Z" fill="url(#newsletter-pot)" />
      <path d="M180 229H249L234 301C232 313 210 322 180 322V229Z" fill="url(#newsletter-pot-side)" fillOpacity=".68" />
      <ellipse cx="180" cy="224" rx="72" ry="17" fill="#F2B47C" />
      <ellipse cx="180" cy="222" rx="60" ry="10" fill="#65412F" />
      <path d="M126 251C141 262 160 267 180 267" stroke="#F3B17C" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
