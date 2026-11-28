"use client";

import React from "react";
import { RotateCcw, Search, X } from "lucide-react";
import {
  BEST_FOR_TAGS,
  BestForTag,
  JEPARA_AREAS,
  JeparaArea,
  PLACE_CATEGORIES,
  PlaceCategory,
  PRICE_FILTER_OPTIONS,
  PriceFilterBracket,
} from "@/types/place";

export interface FilterState {
  q: string;
  kategori: PlaceCategory | "";
  area: JeparaArea | "";
  cocokUntuk: BestForTag[];
  harga: PriceFilterBracket | "";
}

interface FilterSidebarProps {
  filters: FilterState;
  onUpdate: (patch: Partial<FilterState>) => void;
  onToggleBestFor: (tag: BestForTag) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  onCloseMobile?: () => void;
}

export function FilterSidebar({
  filters,
  onUpdate,
  onToggleBestFor,
  onReset,
  hasActiveFilters,
  onCloseMobile,
}: FilterSidebarProps) {
  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-base font-semibold text-espresso">
          Filter
        </h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-sage hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup panel filter"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-sand bg-cream text-espresso lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Pencarian Teks */}
      <div>
        <label
          htmlFor="filter-q"
          className="block text-xs font-medium text-slate-warm"
        >
          Kata Kunci
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-warm"
            aria-hidden="true"
          />
          <input
            id="filter-q"
            type="text"
            value={filters.q}
            onChange={(e) => onUpdate({ q: e.target.value })}
            placeholder="Cari tempat atau menu..."
            className="w-full rounded-xl border border-border-sand bg-cream py-2 pr-3 pl-9 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
          />
        </div>
      </div>

      {/* Kategori */}
      <div>
        <span className="block text-xs font-medium text-slate-warm">
          Kategori
        </span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onUpdate({ kategori: "" })}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              filters.kategori === ""
                ? "bg-sage text-white"
                : "border border-border-sand bg-cream text-slate-warm hover:text-espresso"
            }`}
          >
            Semua
          </button>
          {PLACE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                onUpdate({ kategori: filters.kategori === cat ? "" : cat })
              }
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.kategori === cat
                  ? "bg-sage text-white"
                  : "border border-border-sand bg-cream text-slate-warm hover:text-espresso"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Area di Jepara */}
      <div>
        <label
          htmlFor="filter-area"
          className="block text-xs font-medium text-slate-warm"
        >
          Area di Jepara
        </label>
        <select
          id="filter-area"
          value={filters.area}
          onChange={(e) => onUpdate({ area: e.target.value as JeparaArea | "" })}
          className="mt-2 w-full cursor-pointer rounded-xl border border-border-sand bg-cream px-3 py-2 text-sm text-espresso focus:border-sage focus:outline-none"
        >
          <option value="">Semua Area Jepara</option>
          {JEPARA_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      {/* Cocok Untuk */}
      <div>
        <span className="block text-xs font-medium text-slate-warm">
          Cocok Untuk
        </span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {BEST_FOR_TAGS.map((tag) => {
            const active = filters.cocokUntuk.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onToggleBestFor(tag)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-sage text-white"
                    : "border border-border-sand bg-cream text-slate-warm hover:text-espresso"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rentang Harga */}
      <div>
        <span className="block text-xs font-medium text-slate-warm">
          Rentang Harga
        </span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {PRICE_FILTER_OPTIONS.map((opt) => {
            const active = filters.harga === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onUpdate({ harga: active ? "" : opt.value })
                }
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-sage text-white"
                    : "border border-border-sand bg-cream text-slate-warm hover:text-espresso"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
