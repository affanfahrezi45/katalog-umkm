"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  LocateFixed,
  MapPin,
  MessageCircle,
  Navigation,
  Wallet,
} from "lucide-react";
import { Place } from "@/types/place";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatOperatingHours } from "@/utils/timeUtils";
import {
  ALUN_ALUN_JEPARA,
  buildGoogleMapsDirectionsUrl,
  estimateTravel,
} from "@/utils/distanceUtils";
import { useUserLocation } from "@/components/providers/LocationProvider";

interface StickyInfoCardProps {
  place: Place;
}

export function StickyInfoCard({ place }: StickyInfoCardProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const { userLocation, status, requestLocation } = useUserLocation();

  const origin = userLocation ?? ALUN_ALUN_JEPARA;
  const travel = estimateTravel(origin, place.coordinates, place.area);
  const mapsDirectionsUrl = buildGoogleMapsDirectionsUrl(
    place.coordinates,
    place.contact.mapsUrl,
    userLocation
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(place.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Halo, saya menemukan info tentang ${place.name} di Lokana Jepara. Boleh tanya informasi lebih lanjut?`
  );

  return (
    <aside className="sticky top-24 space-y-6 rounded-2xl border border-border-sand bg-oat/55 p-6">
      {/* Distance & Travel Time */}
      <div className="space-y-1.5 border-b border-border-sand pb-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-warm">
            <Navigation className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Jarak &amp; Waktu Tempuh
          </span>
          {!userLocation && (
            <button
              type="button"
              onClick={requestLocation}
              disabled={status === "loading"}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-sage hover:underline disabled:opacity-60"
            >
              <LocateFixed className="h-3 w-3" aria-hidden="true" />
              <span>{status === "loading" ? "GPS..." : "Pakai Lokasiku"}</span>
            </button>
          )}
        </div>
        <p className="text-sm font-semibold text-espresso">
          {userLocation
            ? `${travel.distanceLabel} dari lokasimu saat ini`
            : `± ${travel.distanceLabel} dari Alun-Alun Jepara`}
        </p>
        <p className="text-xs text-slate-warm">
          {travel.isSeaCrossing
            ? `Sekitar ${travel.durationLabel} (termasuk penyeberangan laut)`
            : `Sekitar ${travel.durationLabel} perjalanan`}
        </p>
      </div>

      {/* Operating Hours */}
      <div className="space-y-2 border-b border-border-sand pb-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-warm">
            Jam Operasional
          </span>
          <StatusBadge
            open={place.openHours.open}
            close={place.openHours.close}
          />
        </div>
        <div className="flex items-start gap-2.5 text-sm text-espresso">
          <Clock
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-warm"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">{place.openHours.days}</p>
            <p className="text-slate-warm">
              {formatOperatingHours(place.openHours.open, place.openHours.close)}
            </p>
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-1.5 border-b border-border-sand pb-5">
        <span className="text-xs font-medium text-slate-warm">
          {place.category === "Wisata Alam"
            ? "Harga Tiket Masuk (HTM)"
            : place.category === "Kerajinan & Oleh-oleh"
              ? "Kisaran Harga Produk"
              : "Kisaran Harga Menu"}
        </span>
        <div className="flex items-center gap-2.5 text-sm text-espresso">
          <Wallet
            className="h-4 w-4 shrink-0 text-slate-warm"
            aria-hidden="true"
          />
          <span className="font-semibold">{place.priceDetail}</span>
        </div>
      </div>

      {/* Address & Maps */}
      <div className="space-y-3 border-b border-border-sand pb-5">
        <span className="text-xs font-medium text-slate-warm">
          Alamat &amp; Lokasi
        </span>
        <div className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-warm"
            aria-hidden="true"
          />
          <span>{place.address}</span>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>
              {userLocation
                ? "Buka Rute dari Lokasimu"
                : "Buka di Google Maps"}
            </span>
          </a>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border-sand bg-elevated px-4 py-2 text-xs font-medium text-espresso transition-colors hover:bg-cream"
          >
            {copiedAddress ? (
              <>
                <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>Alamat Disalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-warm" aria-hidden="true" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Direct Contact */}
      {(place.contact.whatsapp || place.contact.instagram) && (
        <div className="space-y-2.5">
          <span className="text-xs font-medium text-slate-warm">
            Kontak Langsung
          </span>
          <div className="flex flex-col gap-2">
            {place.contact.whatsapp && (
              <a
                href={`https://wa.me/${place.contact.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-sand bg-elevated px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
              >
                <MessageCircle
                  className="h-4 w-4 text-sage"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            )}
            {place.contact.instagram && (
              <a
                href={`https://instagram.com/${place.contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-sand bg-elevated px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-cream"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-sage"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@{place.contact.instagram}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
