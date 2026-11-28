export type PlaceCategory =
  | "Kuliner"
  | "Kafe"
  | "Wisata Alam"
  | "Kerajinan & Oleh-oleh";

export type JeparaArea =
  | "Jepara Kota"
  | "Bandengan & Mlonggo"
  | "Tahunan & Batealit"
  | "Pecangaan & Kalinyamatan"
  | "Mayong & Nalumsari"
  | "Bangsri & Keling"
  | "Karimunjawa";

export type BestForTag =
  | "Bersantai"
  | "Nugas / WFC"
  | "Nongkrong Bareng"
  | "Liburan Keluarga"
  | "Berburu Foto"
  | "Kulineran"
  | "Healing Alam"
  | "Belanja Oleh-oleh";

export type PriceFilterBracket = "under-20k" | "20k-50k" | "above-50k";

export const PRICE_FILTER_OPTIONS: {
  value: PriceFilterBracket;
  label: string;
}[] = [
  { value: "under-20k", label: "< Rp 20.000" },
  { value: "20k-50k", label: "Rp 20.000 - Rp 50.000" },
  { value: "above-50k", label: "> Rp 50.000" },
];

export interface PriceHighlightItem {
  name: string;
  price: string;
  note?: string;
}

export interface Place {
  id: string;
  slug: string;
  name: string;
  category: PlaceCategory;
  area: JeparaArea;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  minPrice: number;
  priceDetail: string;
  priceHighlights: {
    title: string;
    items: PriceHighlightItem[];
  };
  openHours: {
    days: string;
    open: string; // Format "HH:mm"
    close: string; // Format "HH:mm"
  };
  bestFor: BestForTag[];
  highlights: string[];
  facilities?: string[];
  sourceNote?: string;
  photoCredit?: string;
  description: string;
  images: string[];
  contact: {
    whatsapp?: string;
    instagram?: string;
    mapsUrl: string;
  };
  isFeatured: boolean;
}

export const PLACE_CATEGORIES: PlaceCategory[] = [
  "Kuliner",
  "Kafe",
  "Wisata Alam",
  "Kerajinan & Oleh-oleh",
];

export const JEPARA_AREAS: JeparaArea[] = [
  "Jepara Kota",
  "Bandengan & Mlonggo",
  "Tahunan & Batealit",
  "Pecangaan & Kalinyamatan",
  "Mayong & Nalumsari",
  "Bangsri & Keling",
  "Karimunjawa",
];

export const BEST_FOR_TAGS: BestForTag[] = [
  "Bersantai",
  "Nugas / WFC",
  "Nongkrong Bareng",
  "Liburan Keluarga",
  "Berburu Foto",
  "Kulineran",
  "Healing Alam",
  "Belanja Oleh-oleh",
];
