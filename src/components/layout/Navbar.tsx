"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {
      href: "/",
      label: "Beranda",
      activeClass: "bg-[#F7E8D8] text-[#582F0E] border border-[#DFB995]",
      mobileActiveClass: "bg-[#F7E8D8] text-[#582F0E]",
    },
    {
      href: "/explore",
      label: "Eksplorasi",
      activeClass: "bg-[#582F0E] text-white border border-[#582F0E]",
      mobileActiveClass: "bg-[#582F0E] text-white",
    },
    {
      href: "/rute",
      label: "Panduan Rute",
      activeClass: "bg-[#E9EFE5] text-[#2F4A23] border border-[#C3D3B8]",
      mobileActiveClass: "bg-[#E9EFE5] text-[#2F4A23]",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Distinct accent line color per feature section
  const headerAccentBorder = pathname.startsWith("/explore")
    ? "border-b-2 border-[#582F0E]"
    : pathname.startsWith("/rute")
      ? "border-b-2 border-[#4A7337]"
      : pathname.startsWith("/daftar")
        ? "border-b-2 border-[#9E6428]"
        : "border-b-2 border-[#C27D38]";

  return (
    <header
      className={`sticky top-0 z-40 bg-cream/95 backdrop-blur-xs ${headerAccentBorder}`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-espresso transition-opacity hover:opacity-80"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-border-sand">
            <Image
              src="/logo-lokana.jpg"
              alt="Logo Lokana Jepara"
              width={48}
              height={48}
              priority
              className="h-full w-full scale-150 object-cover"
            />
          </span>
          <span>
            Lokana <span className="text-terracotta">Jepara</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? link.activeClass
                  : "border border-transparent text-slate-warm hover:text-espresso"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <Link
            href="/daftar"
            className="rounded-full bg-sage px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            Daftarkan Tempat
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-sand bg-oat text-espresso md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-border-sand bg-cream px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isActive(link.href)
                    ? link.mobileActiveClass
                    : "text-slate-warm"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/daftar"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-sage px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Daftarkan Tempat
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
