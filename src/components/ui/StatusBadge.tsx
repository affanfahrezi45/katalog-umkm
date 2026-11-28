"use client";

import React, { useSyncExternalStore } from "react";
import { isPlaceOpenNow } from "@/utils/timeUtils";

interface StatusBadgeProps {
  open: string;
  close: string;
  className?: string;
}

function subscribeMounted() {
  return () => {};
}

export function StatusBadge({ open, close, className = "" }: StatusBadgeProps) {
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-slate-warm ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-slate-warm/40" />
        Cek Jam
      </span>
    );
  }

  const isOpen = isPlaceOpenNow(open, close);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isOpen
          ? "bg-pastel-sky text-pastel-sky-text"
          : "bg-pastel-peach text-pastel-peach-text"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isOpen ? "bg-[#4A7337]" : "bg-[#C27D38]"
        }`}
      />
      {isOpen ? "Buka" : "Tutup"}
    </span>
  );
}
