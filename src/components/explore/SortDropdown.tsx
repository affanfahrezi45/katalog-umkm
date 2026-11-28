"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";

export type SortOption = "recommended" | "nearest" | "newest" | "price-asc";

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="h-4 w-4 text-slate-warm" aria-hidden="true" />
      <label htmlFor="sort-places" className="sr-only">
        Urutkan hasil
      </label>
      <select
        id="sort-places"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="cursor-pointer rounded-full border border-border-sand bg-oat px-3.5 py-1.5 text-xs font-medium text-espresso focus:border-sage focus:outline-none sm:text-sm"
      >
        <option value="recommended">Urutkan: Rekomendasi</option>
        <option value="nearest">Urutkan: Terdekat</option>
        <option value="newest">Urutkan: Terbaru</option>
        <option value="price-asc">Urutkan: Harga Terendah</option>
      </select>
    </div>
  );
}
