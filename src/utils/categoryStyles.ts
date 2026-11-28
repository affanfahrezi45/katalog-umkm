import { PlaceCategory } from "@/types/place";

export interface CategoryStyle {
  badgeClass: string;
  dotClass: string;
  cardBgClass: string;
  description: string;
}

export const CATEGORY_STYLES: Record<PlaceCategory, CategoryStyle> = {
  "Wisata Alam": {
    badgeClass: "bg-pastel-sky text-pastel-sky-text",
    dotClass: "bg-[#4A7337]",
    cardBgClass: "bg-oat/55 hover:bg-oat text-espresso",
    description: "Pantai pasir putih, air terjun, dan kepulauan tropis.",
  },
  Kuliner: {
    badgeClass: "bg-pastel-peach text-pastel-peach-text",
    dotClass: "bg-[#C27D38]",
    cardBgClass: "bg-oat/55 hover:bg-oat text-espresso",
    description: "Pindang serani, horok-horok, dan kuliner pesisir otentik.",
  },
  Kafe: {
    badgeClass: "bg-pastel-lavender text-pastel-lavender-text",
    dotClass: "bg-[#582F0E]",
    cardBgClass: "bg-oat/55 hover:bg-oat text-espresso",
    description: "Kedai kopi kota, ruang nugas nyaman, dan tempat bersantai.",
  },
  "Kerajinan & Oleh-oleh": {
    badgeClass: "bg-pastel-butter text-pastel-butter-text",
    dotClass: "bg-[#9E6428]",
    cardBgClass: "bg-oat/55 hover:bg-oat text-espresso",
    description: "Tenun ikat Troso, ukiran kayu Mulyoharjo, dan buah tangan.",
  },
};
