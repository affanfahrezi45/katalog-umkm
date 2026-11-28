import React from "react";
import Link from "next/link";
import { PLACES } from "@/data/places";
import { PlaceCard } from "@/components/explore/PlaceCard";

export function FeaturedSection() {
  const featured = PLACES.filter((place) => place.isFeatured).slice(0, 6);

  return (
    <section className="border-t border-[#E5D3C0] bg-oat/45 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="mb-3 block h-0.5 w-10 rounded-full bg-[#C27D38]" />
            <h2 className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
              Rekomendasi Pilihan
            </h2>
            <p className="mt-2 text-sm text-slate-warm sm:text-base">
              UMKM dan destinasi unggulan di Kabupaten Jepara.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-sm font-medium text-terracotta underline-offset-4 hover:underline"
          >
            Lihat semua tempat →
          </Link>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </div>
    </section>
  );
}
