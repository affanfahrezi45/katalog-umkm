import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { PLACES } from "@/data/places";
import { CATEGORY_STYLES } from "@/utils/categoryStyles";
import { ImageGallery } from "@/components/detail/ImageGallery";
import { DetailActions } from "@/components/detail/ShareButton";
import { StickyInfoCard } from "@/components/detail/StickyInfoCard";
import { PriceHighlightCard } from "@/components/detail/PriceHighlightCard";
import { PlaceCard } from "@/components/explore/PlaceCard";

export async function generateStaticParams() {
  return PLACES.map((place) => ({
    slug: place.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = PLACES.find((p) => p.slug === slug);

  if (!place) {
    return {
      title: "Tempat Tidak Ditemukan",
    };
  }

  return {
    title: `${place.name} (${place.area})`,
    description: place.description,
    openGraph: {
      title: `${place.name} — Lokana Jepara`,
      description: place.description,
      images: place.images[0] ? [{ url: place.images[0] }] : [],
    },
  };
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = PLACES.find((p) => p.slug === slug);

  if (!place) {
    notFound();
  }

  const categoryStyle = CATEGORY_STYLES[place.category];

  const similarPlaces = PLACES.filter((p) => p.id !== place.id)
    .sort((a, b) => {
      const scoreA =
        (a.category === place.category ? 2 : 0) +
        (a.area === place.area ? 1 : 0);
      const scoreB =
        (b.category === place.category ? 2 : 0) +
        (b.area === place.area ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-warm"
      >
        <Link href="/" className="hover:text-espresso">
          Beranda
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/explore" className="hover:text-espresso">
          Eksplorasi
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate text-espresso">{place.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-warm">
            <span
              className={`h-2 w-2 rounded-full ${categoryStyle.dotClass}`}
              aria-hidden="true"
            />
            <span>{place.category}</span>
            <span aria-hidden="true">·</span>
            <span>{place.area}</span>
          </div>
          <h1 className="mt-2 font-heading text-2xl font-bold text-espresso sm:text-4xl">
            {place.name}
          </h1>
        </div>

        <DetailActions placeName={place.name} slug={place.slug} />
      </div>

      {/* Single Sharp Large Image */}
      <ImageGallery images={place.images} name={place.name} />

      {(place.photoCredit || place.sourceNote) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-warm">
          {place.photoCredit && <span>{place.photoCredit}</span>}
          {place.sourceNote && <span>{place.sourceNote}</span>}
        </div>
      )}

      {/* Two-Column Content */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="space-y-10 lg:col-span-8">
          {/* Tentang Tempat Ini */}
          <section aria-labelledby="tentang-heading">
            <h2
              id="tentang-heading"
              className="font-heading text-xl font-bold text-espresso"
            >
              Ringkasan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-warm sm:text-base">
              {place.description}
            </p>

            {/* Scannable Best For */}
            <div className="mt-5 flex flex-wrap gap-2">
              {place.bestFor.map((tag) => (
                <Link
                  key={tag}
                  href={`/explore?cocok-untuk=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border-sand bg-oat/70 px-3 py-1 text-xs font-medium text-slate-warm transition-colors hover:text-espresso"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </section>

          {/* Poin Keunggulan */}
          <section
            aria-labelledby="highlights-heading"
            className="border-t border-border-sand pt-8"
          >
            <h2
              id="highlights-heading"
              className="font-heading text-xl font-bold text-espresso"
            >
              Poin Penting
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-warm sm:text-base">
              {place.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Menu & Harga */}
          <PriceHighlightCard
            title={place.priceHighlights.title}
            items={place.priceHighlights.items}
          />

          {/* Fasilitas */}
          {place.facilities && place.facilities.length > 0 && (
            <section
              aria-labelledby="fasilitas-heading"
              className="border-t border-border-sand pt-8"
            >
              <h2
                id="fasilitas-heading"
                className="font-heading text-xl font-bold text-espresso"
              >
                Fasilitas
              </h2>
              <ul className="mt-4 grid gap-2 text-sm text-slate-warm sm:grid-cols-2">
                {place.facilities.map((fac) => (
                  <li key={fac} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4">
          <StickyInfoCard place={place} />
        </div>
      </div>

      {/* Similar Places */}
      <section className="mt-16 border-t border-border-sand pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold text-espresso">
              Tempat Serupa
            </h2>
            <p className="mt-1 text-sm text-slate-warm">
              Rekomendasi lain di Jepara yang berdekatan.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-sm font-medium text-sage underline-offset-4 hover:underline"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {similarPlaces.map((similar) => (
            <PlaceCard key={similar.id} place={similar} />
          ))}
        </div>
      </section>
    </div>
  );
}
