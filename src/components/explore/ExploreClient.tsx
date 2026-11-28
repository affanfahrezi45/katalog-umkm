"use client";

import React, { useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { PLACES } from "@/data/places";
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
import { FilterSidebar, FilterState } from "@/components/explore/FilterSidebar";
import { SortDropdown, SortOption } from "@/components/explore/SortDropdown";
import { PlaceCard } from "@/components/explore/PlaceCard";
import { Button } from "@/components/ui/Button";
import { LocationBanner } from "@/components/explore/LocationBanner";
import { SurpriseMeButton } from "@/components/explore/SurpriseMe";
import { ALUN_ALUN_JEPARA, estimateTravel } from "@/utils/distanceUtils";
import { useUserLocation } from "@/components/providers/LocationProvider";

const PRICE_LABEL_MAP: Record<PriceFilterBracket, string> = {
  "under-20k": "< Rp 20.000",
  "20k-50k": "Rp 20.000 - Rp 50.000",
  "above-50k": "> Rp 50.000",
};

export function ExploreClient() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { userLocation } = useUserLocation();

  const initialQ = searchParams.get("q") ?? "";
  const [searchText, setSearchText] = useState(initialQ);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Parse URL search params into structured filters
  const urlFilters: Omit<FilterState, "q"> = useMemo(() => {
    const rawCat = searchParams.get("kategori") ?? "";
    const kategori: PlaceCategory | "" = PLACE_CATEGORIES.includes(
      rawCat as PlaceCategory
    )
      ? (rawCat as PlaceCategory)
      : "";

    const rawArea = searchParams.get("area") ?? "";
    const area: JeparaArea | "" = JEPARA_AREAS.includes(rawArea as JeparaArea)
      ? (rawArea as JeparaArea)
      : "";

    const rawTags = searchParams
      .getAll("cocok-untuk")
      .flatMap((v) => v.split(","))
      .map((v) => v.trim())
      .filter((v): v is BestForTag =>
        BEST_FOR_TAGS.includes(v as BestForTag)
      );
    const cocokUntuk = Array.from(new Set(rawTags));

    const rawHarga = searchParams.get("harga") ?? "";
    const harga: PriceFilterBracket | "" = PRICE_FILTER_OPTIONS.some(
      (opt) => opt.value === rawHarga
    )
      ? (rawHarga as PriceFilterBracket)
      : "";

    return { kategori, area, cocokUntuk, harga };
  }, [searchParams]);

  const filters: FilterState = useMemo(
    () => ({
      q: searchText,
      ...urlFilters,
    }),
    [searchText, urlFilters]
  );

  const sortBy: SortOption = useMemo(() => {
    const urut = searchParams.get("urut");
    if (urut === "newest" || urut === "price-asc" || urut === "nearest") {
      return urut;
    }
    return "recommended";
  }, [searchParams]);

  const syncParams = (nextFilters: FilterState, nextSort: SortOption) => {
    const params = new URLSearchParams();
    if (nextFilters.q.trim()) params.set("q", nextFilters.q.trim());
    if (nextFilters.kategori) params.set("kategori", nextFilters.kategori);
    if (nextFilters.area) params.set("area", nextFilters.area);
    nextFilters.cocokUntuk.forEach((tag) => params.append("cocok-untuk", tag));
    if (nextFilters.harga) params.set("harga", nextFilters.harga);
    if (nextSort !== "recommended") params.set("urut", nextSort);

    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const handleUpdate = (patch: Partial<FilterState>) => {
    const next = { ...filters, ...patch };

    if (patch.q !== undefined) {
      setSearchText(patch.q);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        syncParams(next, sortBy);
      }, 250);
      return;
    }

    syncParams(next, sortBy);
  };

  const handleToggleBestFor = (tag: BestForTag) => {
    const exists = filters.cocokUntuk.includes(tag);
    const nextTags = exists
      ? filters.cocokUntuk.filter((t) => t !== tag)
      : [...filters.cocokUntuk, tag];
    handleUpdate({ cocokUntuk: nextTags });
  };

  const handleReset = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setSearchText("");
    syncParams(
      { q: "", kategori: "", area: "", cocokUntuk: [], harga: "" },
      "recommended"
    );
  };

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.kategori ||
      filters.area ||
      filters.cocokUntuk.length > 0 ||
      filters.harga
  );

  const filteredPlaces = useMemo(() => {
    const qLower = filters.q.trim().toLowerCase();

    const matched = PLACES.filter((place) => {
      if (filters.kategori && place.category !== filters.kategori) return false;
      if (filters.area && place.area !== filters.area) return false;
      if (filters.harga) {
        if (filters.harga === "under-20k" && place.minPrice >= 20000) return false;
        if (
          filters.harga === "20k-50k" &&
          (place.minPrice < 20000 || place.minPrice > 50000)
        ) {
          return false;
        }
        if (filters.harga === "above-50k" && place.minPrice <= 50000) return false;
      }

      if (filters.cocokUntuk.length > 0) {
        const hasAllTags = filters.cocokUntuk.every((tag) =>
          place.bestFor.includes(tag)
        );
        if (!hasAllTags) return false;
      }

      if (qLower) {
        const haystack = [
          place.name,
          place.area,
          place.category,
          place.address,
          place.description,
          ...place.highlights,
          ...place.bestFor,
          ...(place.facilities ?? []),
          ...place.priceHighlights.items.map((item) => item.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }

      return true;
    });

    if (sortBy === "nearest") {
      const origin = userLocation ?? ALUN_ALUN_JEPARA;
      return [...matched].sort((a, b) => {
        const distA = estimateTravel(origin, a.coordinates, a.area).distanceKm;
        const distB = estimateTravel(origin, b.coordinates, b.area).distanceKm;
        return distA - distB;
      });
    }

    if (sortBy === "price-asc") {
      return [...matched].sort((a, b) => a.minPrice - b.minPrice);
    }

    if (sortBy === "newest") {
      return [...matched].reverse();
    }

    return [...matched].sort(
      (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
    );
  }, [filters, sortBy, userLocation]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Page Header (Cokelat Tua Accent) */}
      <div className="border-b-2 border-[#582F0E]/25 pb-8">
        <span className="mb-3 block h-0.5 w-12 rounded-full bg-[#582F0E]" />
        <h1 className="font-heading text-2xl font-bold text-espresso sm:text-4xl">
          Eksplorasi Jepara
        </h1>
        <p className="mt-2 text-sm text-slate-warm sm:text-base">
          Saring tempat berdasarkan kategori, area, suasana, atau harga.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-10 lg:flex-row">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Filter pencarian"
          className="hidden w-72 shrink-0 self-start rounded-2xl border border-border-sand border-t-2 border-t-[#582F0E] bg-oat/55 p-6 lg:block"
        >
          <FilterSidebar
            filters={filters}
            onUpdate={handleUpdate}
            onToggleBestFor={handleToggleBestFor}
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
          />
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <LocationBanner />

          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-sand bg-oat px-4 py-1.5 text-xs font-medium text-espresso lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Filter</span>
                {hasActiveFilters && (
                  <span className="h-2 w-2 rounded-full bg-sage" />
                )}
              </button>

              <p className="text-sm text-slate-warm">
                Menampilkan{" "}
                <span className="font-semibold text-espresso">
                  {filteredPlaces.length}
                </span>{" "}
                tempat
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <SurpriseMeButton variant="explore" />
              <SortDropdown
                value={sortBy}
                onChange={(nextSort) => syncParams(filters, nextSort)}
              />
            </div>
          </div>

          {/* Active Filter Pills Summary */}
          {hasActiveFilters && (
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {filters.kategori && (
                <button
                  type="button"
                  onClick={() => handleUpdate({ kategori: "" })}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border-sand bg-oat px-3 py-1 text-xs font-medium text-espresso"
                >
                  <span>{filters.kategori}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {filters.area && (
                <button
                  type="button"
                  onClick={() => handleUpdate({ area: "" })}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border-sand bg-oat px-3 py-1 text-xs font-medium text-espresso"
                >
                  <span>{filters.area}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {filters.cocokUntuk.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleToggleBestFor(tag)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border-sand bg-oat px-3 py-1 text-xs font-medium text-espresso"
                >
                  <span>{tag}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}
              {filters.harga && (
                <button
                  type="button"
                  onClick={() => handleUpdate({ harga: "" })}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border-sand bg-oat px-3 py-1 text-xs font-medium text-espresso"
                >
                  <span>{PRICE_LABEL_MAP[filters.harga]}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* Results Grid */}
          {filteredPlaces.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2">
              {filteredPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-border-sand bg-oat/50 px-6 py-16 text-center">
              <p className="font-heading text-lg font-semibold text-espresso">
                Belum ada tempat yang sesuai filter
              </p>
              <p className="mt-1.5 max-w-md text-sm text-slate-warm">
                Coba kurangi kombinasi tag atau kata kunci pencarian agar lebih
                banyak destinasi dan UMKM di Jepara yang muncul.
              </p>
              <Button onClick={handleReset} className="mt-5" size="sm">
                Reset Semua Filter
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Slide-over Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter pencarian"
        >
          <div
            className="fixed inset-0 bg-espresso/40"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 h-full w-full max-w-xs overflow-y-auto bg-cream p-5 shadow-xl">
            <FilterSidebar
              filters={filters}
              onUpdate={handleUpdate}
              onToggleBestFor={handleToggleBestFor}
              onReset={handleReset}
              hasActiveFilters={hasActiveFilters}
              onCloseMobile={() => setMobileFilterOpen(false)}
            />
            <div className="mt-6 border-t border-border-sand pt-4">
              <Button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full"
              >
                Lihat {filteredPlaces.length} Hasil
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
