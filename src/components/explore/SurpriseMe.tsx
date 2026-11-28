"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dices, Navigation, RefreshCw, X } from "lucide-react";
import { PLACES } from "@/data/places";
import { Place } from "@/types/place";
import {
  ALUN_ALUN_JEPARA,
  buildGoogleMapsDirectionsUrl,
  estimateTravel,
} from "@/utils/distanceUtils";
import { useUserLocation } from "@/components/providers/LocationProvider";

type MoodFilterId =
  | "semua"
  | "sejuk"
  | "hemat"
  | "kuliner"
  | "wfc"
  | "keluarga";

const MOOD_OPTIONS: { id: MoodFilterId; label: string }[] = [
  { id: "semua", label: "Bebas" },
  { id: "sejuk", label: "Yang Sejuk" },
  { id: "hemat", label: "Di bawah 30rb" },
  { id: "kuliner", label: "Kulineran" },
  { id: "wfc", label: "Ngopi / WFC" },
  { id: "keluarga", label: "Keluarga" },
];

function filterByMood(mood: MoodFilterId): Place[] {
  switch (mood) {
    case "sejuk":
      return PLACES.filter(
        (p) =>
          p.bestFor.includes("Healing Alam") ||
          p.category === "Wisata Alam" ||
          p.area === "Mayong & Nalumsari"
      );
    case "hemat":
      return PLACES.filter((p) => p.minPrice <= 30000);
    case "kuliner":
      return PLACES.filter(
        (p) => p.category === "Kuliner" || p.bestFor.includes("Kulineran")
      );
    case "wfc":
      return PLACES.filter(
        (p) => p.bestFor.includes("Nugas / WFC") || p.category === "Kafe"
      );
    case "keluarga":
      return PLACES.filter((p) => p.bestFor.includes("Liburan Keluarga"));
    default:
      return PLACES;
  }
}

interface SurpriseMeButtonProps {
  variant?: "hero" | "explore";
}

export function SurpriseMeButton({ variant = "hero" }: SurpriseMeButtonProps) {
  const [open, setOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodFilterId>("semua");
  const [isSpinning, setIsSpinning] = useState(false);
  const [previewName, setPreviewName] = useState<string>("");
  const [pickedPlace, setPickedPlace] = useState<Place | null>(null);
  const { userLocation } = useUserLocation();

  const candidates = useMemo(
    () => filterByMood(selectedMood),
    [selectedMood]
  );

  const runSpin = (pool: Place[]) => {
    const list = pool.length > 0 ? pool : PLACES;
    setIsSpinning(true);
    setPickedPlace(null);

    let step = 0;
    const interval = setInterval(() => {
      const randomPreview = list[Math.floor(Math.random() * list.length)];
      setPreviewName(randomPreview.name);
      step += 1;
      if (step >= 8) {
        clearInterval(interval);
        const filteredWithoutLast =
          pickedPlace && list.length > 1
            ? list.filter((p) => p.id !== pickedPlace.id)
            : list;
        const winner =
          filteredWithoutLast[
            Math.floor(Math.random() * filteredWithoutLast.length)
          ];
        setPickedPlace(winner);
        setIsSpinning(false);
      }
    }, 75);
  };

  const origin = userLocation ?? ALUN_ALUN_JEPARA;
  const travel = pickedPlace
    ? estimateTravel(origin, pickedPlace.coordinates, pickedPlace.area)
    : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          if (!pickedPlace) runSpin(candidates);
        }}
        className={
          variant === "hero"
            ? "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-sand bg-[#EDE0D4] px-3.5 py-1.5 text-xs font-medium text-[#582F0E] transition-colors hover:bg-[#E4D1BF]"
            : "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-sand bg-oat px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:bg-border-sand/70"
        }
      >
        <Dices className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Acak Tujuan</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="surprise-modal-title"
        >
          <div
            className="fixed inset-0 bg-espresso/40"
            onClick={() => setOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md rounded-3xl border border-border-sand bg-cream p-6 shadow-lg sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-sage">Surprise Me</p>
                <h2
                  id="surprise-modal-title"
                  className="mt-1 font-heading text-xl font-bold text-espresso"
                >
                  Acak Tujuan di Jepara
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup generator acak tujuan"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-sand bg-elevated text-espresso hover:bg-oat"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {MOOD_OPTIONS.map((mood) => {
                const active = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => {
                      setSelectedMood(mood.id);
                      runSpin(filterByMood(mood.id));
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-sage text-white"
                        : "border border-border-sand bg-elevated text-slate-warm hover:text-espresso"
                    }`}
                  >
                    {mood.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              {isSpinning ? (
                <div className="flex h-60 flex-col items-center justify-center rounded-2xl border border-border-sand bg-oat/50 p-6 text-center">
                  <Dices
                    className="h-8 w-8 animate-spin text-sage"
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-heading text-base font-semibold text-espresso">
                    {previewName}
                  </p>
                </div>
              ) : pickedPlace ? (
                <div className="overflow-hidden rounded-2xl border border-border-sand bg-elevated">
                  <div className="relative aspect-[16/10] w-full bg-oat">
                    <Image
                      src={pickedPlace.images[0]}
                      alt={pickedPlace.name}
                      fill
                      sizes="450px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-warm">
                      {pickedPlace.category} · {pickedPlace.area}
                      {travel && ` · ± ${travel.distanceLabel}`}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-semibold text-espresso">
                      {pickedPlace.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sage">
                      {pickedPlace.priceDetail}
                    </p>

                    <div className="mt-5 flex items-center gap-2.5">
                      <Link
                        href={`/explore/${pickedPlace.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex-1 rounded-full bg-sage px-4 py-2 text-center text-xs font-medium text-white hover:bg-sage-hover"
                      >
                        Lihat Detail
                      </Link>
                      <a
                        href={buildGoogleMapsDirectionsUrl(
                          pickedPlace.coordinates,
                          pickedPlace.contact.mapsUrl,
                          userLocation
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-sand bg-oat px-4 py-2 text-xs font-medium text-espresso hover:bg-border-sand/60"
                      >
                        <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-warm">
              <span>{candidates.length} pilihan tersedia</span>
              <button
                type="button"
                disabled={isSpinning}
                onClick={() => runSpin(candidates)}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-sage hover:underline disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isSpinning ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>Acak Lagi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
