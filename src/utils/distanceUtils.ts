export interface Coordinates {
  lat: number;
  lng: number;
}

export const ALUN_ALUN_JEPARA: Coordinates = {
  lat: -6.5919,
  lng: 110.6686,
};

const PELABUHAN_KARTINI: Coordinates = {
  lat: -6.5924,
  lng: 110.6512,
};

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Menghitung jarak garis lurus (Haversine) dalam kilometer.
 */
export function haversineDistanceKm(a: Coordinates, b: Coordinates): number {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);

  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export interface TravelEstimate {
  distanceKm: number;
  distanceLabel: string;
  durationMinutes: number;
  durationLabel: string;
  isSeaCrossing: boolean;
}

/**
 * Menghitung estimasi jarak tempuh jalan darat & waktu perjalanan
 * menggunakan faktor koreksi rute jalan agar mendekati estimasi peta navigasi.
 */
export function estimateTravel(
  origin: Coordinates,
  destination: Coordinates,
  area?: string
): TravelEstimate {
  const straightKm = haversineDistanceKm(origin, destination);

  // Deteksi penyeberangan laut ke Karimunjawa dari daratan
  const originInMainland = origin.lat < -6.1;
  const destInKarimunjawa = area === "Karimunjawa" || destination.lat > -6.1;
  const isSeaCrossing = originInMainland && destInKarimunjawa;

  if (isSeaCrossing) {
    const roadToPortKm = haversineDistanceKm(origin, PELABUHAN_KARTINI) * 1.25;
    const roadMinutes = Math.round((roadToPortKm / 38) * 60);
    const totalKm = Math.round(straightKm * 10) / 10;
    // Estimasi kapal cepat Express Bahari (~120 menit) + waktu darat ke pelabuhan
    const durationMinutes = Math.max(120, 120 + roadMinutes);

    return {
      distanceKm: totalKm,
      distanceLabel: `${totalKm.toFixed(1).replace(".", ",")} km`,
      durationMinutes,
      durationLabel: formatDuration(durationMinutes),
      isSeaCrossing: true,
    };
  }

  // Faktor koreksi jarak jalan darat di Jepara (~1.28x garis lurus)
  const roadKm = Math.max(0.2, Math.round(straightKm * 1.28 * 10) / 10);
  // Kecepatan rata-rata berkendara lokal (~36 km/jam)
  const durationMinutes = Math.max(2, Math.round((roadKm / 36) * 60));

  return {
    distanceKm: roadKm,
    distanceLabel: `${roadKm.toFixed(1).replace(".", ",")} km`,
    durationMinutes,
    durationLabel: formatDuration(durationMinutes),
    isSeaCrossing: false,
  };
}

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes < 60) {
    return `${totalMinutes} menit`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (mins === 0) return `${hours} jam`;
  return `${hours} jam ${mins} mnt`;
}

export function buildGoogleMapsDirectionsUrl(
  destination: Coordinates,
  fallbackUrl: string,
  origin?: Coordinates | null
): string {
  if (!origin) return fallbackUrl;
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`;
}
