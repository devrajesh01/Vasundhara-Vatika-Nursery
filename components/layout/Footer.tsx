import Image from "next/image";
import Link from "next/link";
import { LeafIcon, MailIcon } from "@/components/icons";

const socialPlatforms = ["Facebook", "Instagram", "YouTube", "LinkedIn"] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-brand-emerald/10 bg-[#f3f7f1] text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0"
      >
        <Image
          src="/home/randmstuf.png"
          alt=""
          width={408}
          height={612}
          className="h-40 w-auto opacity-40"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-4 text-brand-emerald/[0.08]"
      >
        <LeafIcon size={84} className="rotate-12" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-5 pt-24 sm:px-8 sm:pt-28">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link
            href="/"
            className="shrink-0"
            aria-label="Vasundhara Vatika Nursery home"
          >
            <Image
              src="/Vasundhara-Brand-Logo.png"
              alt="Vasundhara Vatika Nursery"
              width={866}
              height={288}
              className="h-10 w-auto"
            />
          </Link>

          <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold tracking-wider text-foreground">
                GET IN TOUCH
              </p>
              <a
                href="mailto:hello@vasundharavatika.in"
                className="mt-1 inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-brand-emerald"
              >
                <MailIcon size={16} />
                hello@vasundharavatika.in
              </a>
            </div>

            <div className="flex items-center gap-2">
              {socialPlatforms.map((platform) => (
                <span
                  key={platform}
                  role="img"
                  aria-label={platform}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-emerald/15 text-foreground transition-colors hover:bg-brand-emerald/5"
                >
                  <SocialIcon name={platform} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-foreground/10 pt-4 text-xs text-foreground/55 sm:flex-row">
          <p>© 2026 Vasundhara Vatika Nursery. All rights reserved.</p>
          <nav aria-label="Footer links" className="flex items-center gap-5">
            <a href="#about" className="transition-colors hover:text-brand-emerald">
              About
            </a>
            <a href="#services" className="transition-colors hover:text-brand-emerald">
              Services
            </a>
            <a
              href="mailto:hello@vasundharavatika.in"
              className="transition-colors hover:text-brand-emerald"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: (typeof socialPlatforms)[number] }) {
  switch (name) {
    case "Facebook":
      return (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <path d="M17.5 6.5h.01" />
        </svg>
      );
    case "YouTube":
      return (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="#f3f7f1" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.5 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 10h3v9H5zM10 10h2.9v1.2h.1c.4-.7 1.3-1.4 2.8-1.4 3 0 3.6 1.9 3.6 4.3V19h-3v-4.3c0-1 0-2.2-1.4-2.2s-1.7 1.1-1.7 2.1V19h-3z" />
        </svg>
      );
  }
}
