import React from "react";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-border-sand bg-oat p-8 sm:flex-row sm:items-center sm:p-12">
        <div className="max-w-lg space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
            Pelaku Usaha &amp; Wisata Jepara
          </p>
          <h2 className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
            Daftarkan Tempat Usaha Anda
          </h2>
          <p className="text-sm leading-relaxed text-slate-warm sm:text-base">
            Bantu wisatawan dan warga menemukan kedai kopi, kuliner, atau objek
            wisata lokal Anda di Jepara.
          </p>
        </div>

        <Link
          href="/daftar"
          className="inline-flex shrink-0 items-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          Daftarkan Sekarang
        </Link>
      </div>
    </section>
  );
}
