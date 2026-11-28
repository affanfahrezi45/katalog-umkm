"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Link2, MessageCircle, Navigation } from "lucide-react";
import { Place } from "@/types/place";
import { CATEGORY_STYLES } from "@/utils/categoryStyles";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  ALUN_ALUN_JEPARA,
  buildGoogleMapsDirectionsUrl,
  estimateTravel,
} from "@/utils/distanceUtils";
import { useUserLocation } from "@/components/providers/LocationProvider";

interface PlaceCardProps {
  place: Place;
}

export function PlaceCard({ place }: PlaceCardProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const { userLocation } = useUserLocation();

  const categoryStyle = CATEGORY_STYLES[place.category];

  const origin = userLocation ?? ALUN_ALUN_JEPARA;
  const travel = estimateTravel(origin, place.coordinates, place.area);
  const mapsDirectionsUrl = buildGoogleMapsDirectionsUrl(
    place.coordinates,
    place.contact.mapsUrl,
    userLocation
  );

  const getDetailUrl = () =>
    typeof window !== "undefined"
      ? `${window.location.origin}/explore/${place.slug}`
      : `/explore/${place.slug}`;

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(getDetailUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleQuickWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = `Cek tempat ini di Jepara yuk: ${place.name} - ${getDetailUrl()}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-sand bg-elevated transition-colors hover:border-[#C27D38]/65">
      {/* Unobstructed Sharp Image (16:10) */}
      <Link
        href={`/explore/${place.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-oat"
      >
        {!imgError ? (
          <Image
            src={place.images[0]}
            alt={`${place.name} di ${place.area}, Jepara`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-warm">
            {place.name}
          </div>
        )}
      </Link>

      {/* Clean Aligned Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Meta Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 text-xs text-slate-warm">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${categoryStyle.dotClass}`}
              aria-hidden="true"
            />
            <span className="truncate font-medium">{place.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{place.area}</span>
          </div>
          <StatusBadge open={place.openHours.open} close={place.openHours.close} />
        </div>

        {/* Title */}
        <Link
          href={`/explore/${place.slug}`}
          className="mt-2.5 block font-heading text-lg font-semibold leading-snug text-espresso transition-colors group-hover:text-sage"
        >
          {place.name}
        </Link>

        {/* Price & Travel Info */}
        <div className="mt-2 space-y-1 text-sm text-slate-warm">
          <p className="font-medium text-espresso">{place.priceDetail}</p>
          <p className="text-xs">
            {userLocation
              ? `${travel.distanceLabel} dari lokasimu · ${travel.durationLabel}`
              : `± ${travel.distanceLabel} dari Alun-Alun · ${travel.durationLabel}`}
          </p>
        </div>

        {/* Minimal Direct Actions */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-sand pt-4 mt-5 text-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleQuickCopy}
              aria-label={`Salin tautan ${place.name}`}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-warm transition-colors hover:text-espresso"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                  <span className="text-sage">Tautan disalin!</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleQuickWhatsApp}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-warm transition-colors hover:text-espresso"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WA</span>
            </button>
          </div>

          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-sage transition-colors hover:text-sage-hover"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Buka Maps</span>
          </a>
        </div>
      </div>
    </article>
  );
}
