import React from "react";
import Link from "next/link";
import Image from "next/image";
import { JEPARA_AREAS, PLACE_CATEGORIES } from "@/types/place";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-sand bg-oat">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-espresso"
            >
              <span className="h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-border-sand">
                <Image
                  src="/logo-lokana.jpg"
                  alt="Logo Lokana Jepara"
                  width={40}
                  height={40}
                  className="h-full w-full scale-150 object-cover"
                />
              </span>
              <span>
                Lokana <span className="text-terracotta">Jepara</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-warm">
              Direktori terkurasi UMKM lokal dan destinasi wisata Kabupaten Jepara.
            </p>
          </div>

          {/* Kategori */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-espresso">
              Kategori
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLACE_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/explore?kategori=${encodeURIComponent(category)}`}
                    className="text-slate-warm transition-colors hover:text-espresso"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Area */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-espresso">
              Area Jepara
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {JEPARA_AREAS.slice(0, 5).map((area) => (
                <li key={area}>
                  <Link
                    href={`/explore?area=${encodeURIComponent(area)}`}
                    className="text-slate-warm transition-colors hover:text-espresso"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan */}
          <div>
            <h3 className="font-heading text-sm font-semibold text-espresso">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-warm">
              <li>Kabupaten Jepara, Jawa Tengah</li>
              <li>kurasi@lokanajepara.id</li>
              <li>
                <Link href="/rute" className="text-sage hover:underline">
                  Panduan Rute Sehari
                </Link>
              </li>
              <li>
                <Link href="/daftar" className="text-sage hover:underline">
                  Daftarkan Tempat
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border-sand pt-6 text-xs text-slate-warm">
          <p>© 2026 Lokana Jepara. Etalase Digital Bumi Kartini.</p>
        </div>
      </div>
    </footer>
  );
}
