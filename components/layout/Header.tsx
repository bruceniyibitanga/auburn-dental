"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Location", href: "/#location" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-secondary">
      <nav className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-sans text-lg font-semibold tracking-tight text-text"
        >
          {business.name}
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text/70 hover:text-text transition-colors uppercase tracking-widest"
            >
              {link.label}
            </a>
          ))}
          <Button variant="outline" href={business.phoneHref} className="px-5">
            Call {business.phoneDisplay}
          </Button>
          <Button variant="accent" href="/booking">
            Book Now
          </Button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-text"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-primary border-t border-secondary">
          <div className="flex flex-col px-6 py-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-text/70 hover:text-text uppercase tracking-widest py-2"
              >
                {link.label}
              </a>
            ))}
            <Button variant="outline" href={business.phoneHref}>
              Call {business.phoneDisplay}
            </Button>
            <Button variant="accent" href="/booking">
              Book Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
