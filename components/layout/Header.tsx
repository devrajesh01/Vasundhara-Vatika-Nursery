"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Shop", href: "#shop" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent font-sans">
      <div className="mx-3 mt-3 flex items-center justify-between rounded-full border border-white/80 bg-white/95 px-4 py-2 shadow-lg backdrop-blur-md sm:mx-5 sm:mt-5 sm:px-6 lg:mx-auto lg:max-w-7xl">
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center" aria-label="Vasundhara Vatika Nursery home">
          <Image
            src="/Vasundhara-Brand-Logo.png"
            alt="Vasundhara Vatika Nursery"
            width={866}
            height={288}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                link.active
                  ? "bg-brand-emerald text-white"
                  : "text-foreground/70 hover:bg-brand-emerald/5 hover:text-brand-emerald"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── CTA ── */}
        <div className="hidden lg:block">
          <Button variant="terracotta" size="sm" href="#contact">
            Get A Quote
          </Button>
        </div>

        {/* ── Mobile Toggle ── */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="border-t border-foreground/5 bg-white px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  link.active
                    ? "bg-brand-emerald text-white"
                    : "text-foreground/70 hover:bg-brand-emerald/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <Button variant="terracotta" size="md" href="#contact" className="w-full">
              Get A Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
