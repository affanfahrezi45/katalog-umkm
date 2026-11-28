import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MINI_ITINERARIES } from "@/data/itineraries";

interface ItinerarySectionProps {
  limit?: number;
  showHeaderLink?: boolean;
}

export function ItinerarySection({
  limit,
  showHeaderLink = true,
}: ItinerarySectionProps) {
  const items = limit ? MINI_ITINERARIES.slice(0, limit) : MINI_ITINERARIES;
  const isRoutePage = !showHeaderLink;

  return (
    <section
      className={`bg-cream ${
        isRoutePage
          ? "py-12 sm:py-16"
          : "border-t border-[#E5D3C0] py-16 sm:py-24"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-3 sm:flex-row sm:items-end ${
            isRoutePage ? "border-b-2 border-[#4A7337]/25 pb-8" : ""
          }`}
        >
          <div>
            <span
              className={`mb-3 block h-0.5 w-12 rounded-full ${
                isRoutePage ? "bg-[#4A7337]" : "bg-[#C27D38]"
              }`}
            />
            <h2 className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
              Panduan Rute Sehari
            </h2>
            <p className="mt-2 text-sm text-slate-warm sm:text-base">
              Inspirasi rute perjalanan yang saling terhubung di Jepara.
            </p>
          </div>

          {showHeaderLink && (
            <Link
              href="/rute"
              className="text-sm font-medium text-[#4A7337] underline-offset-4 hover:underline"
            >
              Lihat semua {MINI_ITINERARIES.length} rute →
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((itinerary) => (
            <article
              key={itinerary.id}
              className="flex flex-col justify-between rounded-2xl border border-[#C9D7C0] border-t-2 border-t-[#4A7337] bg-elevated p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-warm">
                  <span className="font-semibold text-[#4A7337]">
                    {itinerary.vibe}
                  </span>
                  <span>{itinerary.duration}</span>
                </div>

                <h3 className="mt-2 font-heading text-xl font-semibold text-espresso">
                  {itinerary.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-warm">
                  {itinerary.subtitle}
                </p>

                <ol className="mt-6 space-y-4 border-t border-[#E3EBDC] pt-5">
                  {itinerary.stops.map((stop, idx) => (
                    <li key={stop.placeSlug} className="flex gap-3.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E9EFE5] text-xs font-semibold text-[#2F4A23]">
                        {idx + 1}
                      </span>

                      <div className="flex-1">
                        <p className="text-xs text-slate-warm">
                          {stop.timeLabel} · {stop.area}
                        </p>
                        <Link
                          href={`/explore/${stop.placeSlug}`}
                          className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-espresso transition-colors hover:text-[#4A7337]"
                        >
                          <span>{stop.placeName}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <p className="mt-0.5 text-xs text-slate-warm">
                          {stop.activity}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
