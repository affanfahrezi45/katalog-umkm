import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreClient } from "@/components/explore/ExploreClient";

export const metadata: Metadata = {
  title: "Eksplorasi UMKM & Wisata",
  description:
    "Temukan dan saring tempat kuliner, kafe, wisata alam, dan sentra kerajinan di Kabupaten Jepara berdasarkan area dan suasana kunjungan.",
};

function ExploreFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="h-8 w-64 animate-pulse rounded-xl bg-oat" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-80 animate-pulse rounded-2xl border border-border-sand bg-oat/70"
          />
        ))}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<ExploreFallback />}>
      <ExploreClient />
    </Suspense>
  );
}
