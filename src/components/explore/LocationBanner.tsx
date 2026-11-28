"use client";

import React from "react";
import { LocateFixed, RotateCcw } from "lucide-react";
import { useUserLocation } from "@/components/providers/LocationProvider";

export function LocationBanner() {
  const { userLocation, status, errorMessage, requestLocation, clearLocation } =
    useUserLocation();

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-sand bg-oat/60 px-5 py-3.5 text-xs sm:text-sm">
      <div className="text-slate-warm">
        {userLocation ? (
          <span>
            Jarak dihitung dari{" "}
            <strong className="font-medium text-espresso">
              lokasimu saat ini
            </strong>
          </span>
        ) : (
          <span>
            Estimasi jarak dari{" "}
            <strong className="font-medium text-espresso">
              Alun-Alun Jepara
            </strong>
          </span>
        )}
        {errorMessage && (
          <span className="ml-2 text-xs text-pastel-peach-text">
            {errorMessage}
          </span>
        )}
      </div>

      {userLocation ? (
        <button
          type="button"
          onClick={clearLocation}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-warm hover:text-espresso"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset ke Alun-Alun</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={requestLocation}
          disabled={status === "loading"}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-sand bg-elevated px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:bg-cream disabled:opacity-60"
        >
          <LocateFixed className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <span>
            {status === "loading" ? "Mendeteksi GPS..." : "Gunakan Lokasiku"}
          </span>
        </button>
      )}
    </div>
  );
}
