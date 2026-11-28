import React from "react";
import Link from "next/link";
import { Coffee, Compass, Palette, Utensils } from "lucide-react";
import { PLACE_CATEGORIES, PlaceCategory } from "@/types/place";
import { CATEGORY_STYLES } from "@/utils/categoryStyles";
import { PLACES } from "@/data/places";

const CATEGORY_ICONS: Record<PlaceCategory, React.ReactNode> = {
  Kuliner: <Utensils className="h-5 w-5 text-sage" aria-hidden="true" />,
  Kafe: <Coffee className="h-5 w-5 text-sage" aria-hidden="true" />,
  "Wisata Alam": <Compass className="h-5 w-5 text-sage" aria-hidden="true" />,
  "Kerajinan & Oleh-oleh": (
    <Palette className="h-5 w-5 text-sage" aria-hidden="true" />
  ),
};

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="mb-3 block h-0.5 w-10 rounded-full bg-[#C27D38]" />
          <h2 className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
            Jelajah Kategori
          </h2>
          <p className="mt-2 text-sm text-slate-warm sm:text-base">
            Pilih kategori sesuai agenda kunjungan Anda.
          </p>
        </div>
        <Link
          href="/explore"
          className="text-sm font-medium text-terracotta underline-offset-4 hover:underline"
        >
          Lihat semua direktori →
        </Link>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLACE_CATEGORIES.map((category) => {
          const style = CATEGORY_STYLES[category];
          const count = PLACES.filter((p) => p.category === category).length;

          return (
            <Link
              key={category}
              href={`/explore?kategori=${encodeURIComponent(category)}`}
              className={`group flex flex-col justify-between rounded-2xl border border-border-sand p-6 transition-colors ${style.cardBgClass}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream">
                    {CATEGORY_ICONS[category]}
                  </span>
                  <span className="text-xs font-medium text-slate-warm">
                    {count} tempat
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-base font-semibold text-espresso">
                  {category}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-warm">
                  {style.description}
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-sage group-hover:underline">
                Buka kategori →
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
