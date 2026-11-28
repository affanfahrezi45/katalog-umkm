import React from "react";
import type { Metadata } from "next";
import { ItinerarySection } from "@/components/home/ItinerarySection";

export const metadata: Metadata = {
  title: "Panduan Rute Sehari di Jepara",
  description:
    "Kumpulan paket inspirasi rute perjalanan sehari di Jepara: wisata pesisir, lereng Muria, bahari Pulau Panjang, hingga WFC & kota ukir.",
};

export default function RutePage() {
  return <ItinerarySection showHeaderLink={false} />;
}
