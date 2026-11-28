export interface ItineraryStop {
  timeLabel: string;
  activity: string;
  placeSlug: string;
  placeName: string;
  area: string;
}

export interface MiniItinerary {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  vibe: string;
  accentBg: string;
  stops: ItineraryStop[];
}

export const MINI_ITINERARIES: MiniItinerary[] = [
  {
    id: "pesisir-santai",
    title: "Seharian Santai di Pesisir Jepara",
    subtitle:
      "Kombinasi kuliner laut otentik, wisata kriya tenun legendaris, dan penutup sunset tepi pantai.",
    duration: "09.00 – 19.00 WIB",
    vibe: "Kuliner & Sunset",
    accentBg: "from-[#FFE5D8] via-[#FFF6CE] to-[#D4F6EE]",
    stops: [
      {
        timeLabel: "09.30 WIB",
        activity: "Sarapan / makan siang Pindang Serani legendaris",
        placeSlug: "rm-cipto-roso-pindang-serani-jepara",
        placeName: "RM Cipto Roso — Pindang Serani",
        area: "Jepara Kota",
      },
      {
        timeLabel: "13.00 WIB",
        activity: "Belanja kain Tenun Ikat Troso & lihat proses ATBM",
        placeSlug: "galeri-tenun-ikat-troso-dewani",
        placeName: "Galeri Tenun Ikat Troso Dewani",
        area: "Pecangaan",
      },
      {
        timeLabel: "16.30 WIB",
        activity: "Menikmati sunset di hamparan pasir putih Pantai Bandengan",
        placeSlug: "pantai-bandengan-tirto-samodra",
        placeName: "Pantai Bandengan (Tirto Samodra)",
        area: "Bandengan",
      },
    ],
  },
  {
    id: "lereng-muria",
    title: "Wisata Sejuk Lereng Muria",
    subtitle:
      "Pelarian singkat dari panasnya kota menuju rimbun air terjun, hutan pinus, dan kebun kopi pegunungan.",
    duration: "07.30 – 16.00 WIB",
    vibe: "Healing Alam",
    accentBg: "from-[#D5F7EF] via-[#EEFCF7] to-[#FFF6CE]",
    stops: [
      {
        timeLabel: "08.00 WIB",
        activity: "Trekking ringan & main air di Air Terjun Songgo Langit",
        placeSlug: "air-terjun-songgo-langit-bucu",
        placeName: "Air Terjun Songgo Langit",
        area: "Kembang",
      },
      {
        timeLabel: "11.30 WIB",
        activity: "Ngopi Robusta Tempur & singkong hangat di teras lembah",
        placeSlug: "kedai-kopi-tempur-lereng-muria",
        placeName: "Kedai Kopi Tempur & Teras Muria",
        area: "Lereng Muria",
      },
      {
        timeLabel: "14.00 WIB",
        activity: "Menikmati panorama lembah hijau dari Bukit Bejagan",
        placeSlug: "bukit-bejagan-desa-tempur-keling",
        placeName: "Bukit Bejagan Desa Tempur",
        area: "Keling",
      },
    ],
  },
  {
    id: "bahari-oleh-oleh",
    title: "Jelajah Bahari & Oleh-Oleh Khas",
    subtitle:
      "Cocok untuk liburan keluarga: menyeberang ke pulau tropis, santap seafood, lalu berburu buah tangan khas.",
    duration: "08.00 – 18.00 WIB",
    vibe: "Liburan Keluarga",
    accentBg: "from-[#FFF6CE] via-[#FFE5D8] to-[#D4F6EE]",
    stops: [
      {
        timeLabel: "08.30 WIB",
        activity: "Naik perahu wisata dari Pantai Kartini ke Pulau Panjang",
        placeSlug: "wisata-bahari-pulau-panjang",
        placeName: "Pulau Panjang Jepara",
        area: "Jepara Kota",
      },
      {
        timeLabel: "13.00 WIB",
        activity: "Santap ikan bakar segar di tepi Pantai Pungkruk",
        placeSlug: "sentra-kuliner-seafood-pantai-pungkruk",
        placeName: "Sentra Seafood Pantai Pungkruk",
        area: "Mlonggo",
      },
      {
        timeLabel: "16.30 WIB",
        activity: "Belanja Carang Madu, Kacang Oven & Sirup Kawista",
        placeSlug: "rumah-oleh-oleh-khas-jepara-kartini",
        placeName: "Rumah Oleh-Oleh Khas Jepara",
        area: "Tahunan",
      },
    ],
  },
  {
    id: "wfc-kota-ukir",
    title: "Ngopi Roastery & Heritage Kota Ukir",
    subtitle:
      "Mulai pagi dengan sarapan Lontong Krubyuk, ngopi santai di roastery kota, dan berburu jajanan sore.",
    duration: "08.00 – 17.30 WIB",
    vibe: "Kopi & Kuliner",
    accentBg: "from-[#FFE2D2] via-[#FFF6CE] to-[#E3FBF5]",
    stops: [
      {
        timeLabel: "08.00 WIB",
        activity: "Sarapan Lontong Krubyuk ikonik di Jobokuto",
        placeSlug: "lontong-krubyuk-bu-ripah-jobokuto",
        placeName: "Lontong Krubyuk Bu Ripah",
        area: "Jepara Kota",
      },
      {
        timeLabel: "10.30 WIB",
        activity: "Ngopi manual brew & kerja fokus di Blackbean Roastery",
        placeSlug: "blackbean-coffee-house-roastery-jepara",
        placeName: "Blackbean Coffee House & Roastery",
        area: "Jepara Kota",
      },
      {
        timeLabel: "15.00 WIB",
        activity: "Berburu Horok-Horok & Rondho Royal di Pasar Sore Karangrandu",
        placeSlug: "pasar-sore-karangrandu-horok-horok",
        placeName: "Pasar Sore Karangrandu",
        area: "Pecangaan",
      },
    ],
  },
];
