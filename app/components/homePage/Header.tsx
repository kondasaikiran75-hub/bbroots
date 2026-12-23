"use client"

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <div className="bg-[#D4AF37] px-4 py-2 text-center text-sm font-medium text-[#123524]">
        Welcome to BB Roots | Goodness from our Roots
      </div>

      <header className="sticky top-0 z-50 bg-[#123524] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-3xl font-bold text-[#D4AF37]">
            BB Roots
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-[#D4AF37]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link href="/login" className="hover:text-[#D4AF37]">
              Login
            </Link>

            <Link
              href="/cart"
              className="rounded-full border border-[#D4AF37] px-5 py-2 text-[#D4AF37]"
            >
              Cart
            </Link>
          </div>

          <button
            type="button"
            className="text-2xl md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t border-white/20 px-5 py-5 md:hidden">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link href="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>

            <Link href="/cart" onClick={() => setMenuOpen(false)}>
              Cart
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}