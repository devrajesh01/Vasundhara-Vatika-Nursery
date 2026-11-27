"use client";

import { useState } from "react";
import { LeafIcon } from "@/components/icons";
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
    <header className="sticky top-0 z-50 border-b border-foreground/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* ── Logo ── */}
        <a href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-emerald">
            <LeafIcon className="text-white" size={18} />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
            Vasundhara Vatika
          </span>
        </a>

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
