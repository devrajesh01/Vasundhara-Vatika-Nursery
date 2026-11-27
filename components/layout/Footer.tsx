import Image from "next/image";
import Link from "next/link";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  ChevronRightIcon,
} from "@/components/icons";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Plant Gallery", href: "#portfolio" },
  { label: "Blog & Tips", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
  { label: "Get A Quote", href: "#contact" },
];

const services = [
  "Plant Nursery & Sales",
  "Garden Landscaping",
  "Lawn Maintenance",
  "Watering & Irrigation",
  "Indoor Plantation",
  "Vegetable Gardening",
];

export function Footer() {
  return (
    <footer className="bg-brand-forest text-white">
      {/* ── Main Grid ── */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Col 1 — Brand */}
        <div className="space-y-5">
          <Link href="/" className="inline-flex rounded-md bg-white px-2 py-1" aria-label="Vasundhara Vatika Nursery home">
            <Image
              src="/Vasundhara-Brand-Logo.png"
              alt="Vasundhara Vatika Nursery"
              width={866}
              height={288}
              className="h-12 w-auto"
            />
          </Link>
          <p className="text-sm leading-relaxed text-white/70">
            Bringing nature closer to your home with curated plants, garden
            essentials, and expert botanical care since 2010.
          </p>
          {/* Social */}
          <div className="flex gap-3">
            {["facebook", "instagram", "twitter", "youtube"].map((name) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-emerald"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div>
          <h3 className="mb-5 text-base text-white">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <ChevronRightIcon size={12} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div>
          <h3 className="mb-5 text-base text-white">Our Services</h3>
          <ul className="space-y-3">
            {services.map((name) => (
              <li key={name}>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <ChevronRightIcon size={12} />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact Info */}
        <div>
          <h3 className="mb-5 text-base text-white">Contact Info</h3>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 shrink-0 text-brand-emerald" size={18} />
              <span>123 Green Valley Road, Jaipur, Rajasthan 302001</span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="shrink-0 text-brand-emerald" size={18} />
              <a href="tel:+919876543210" className="hover:text-white">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon className="shrink-0 text-brand-emerald" size={18} />
              <a href="mailto:hello@vasundharavatika.in" className="hover:text-white">
                hello@vasundharavatika.in
              </a>
            </li>
            <li className="flex items-center gap-3">
              <ClockIcon className="shrink-0 text-brand-emerald" size={18} />
              <span>Mon – Sat: 8 AM – 7 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/50 sm:flex-row lg:px-8">
          <p>© 2026 Vasundhara Vatika Nursery. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Tiny social icons ── */
function SocialIcon({ name }: { name: string }) {
  const size = 16;
  switch (name) {
    case "facebook":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <path d="M17.5 6.5h.01" />
        </svg>
      );
    case "twitter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="#126B34" />
        </svg>
      );
    default:
      return null;
  }
}
