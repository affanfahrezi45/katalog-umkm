/**
 * Memeriksa apakah tempat sedang buka berdasarkan waktu saat ini di WIB (Asia/Jakarta).
 * Mendukung jam operasional normal (misal 08:00 - 22:00), lewat tengah malam (misal 17:00 - 01:00),
 * serta operasional 24 jam (00:00 - 23:59 atau open === close).
 */
export function isPlaceOpenNow(openTime: string, closeTime: string): boolean {
  if (!openTime || !closeTime) return false;
  if (openTime === "00:00" && (closeTime === "23:59" || closeTime === "24:00")) {
    return true;
  }

  const now = new Date();
  const wibString = now.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const [currentHour, currentMinute] = wibString.split(":").map(Number);
  const currentTotal = currentHour * 60 + currentMinute;

  const [openHour, openMinute] = openTime.split(":").map(Number);
  const openTotal = openHour * 60 + openMinute;

  const [closeHour, closeMinute] = closeTime.split(":").map(Number);
  const closeTotal = closeHour * 60 + closeMinute;

  if (Number.isNaN(currentTotal) || Number.isNaN(openTotal) || Number.isNaN(closeTotal)) {
    return false;
  }

  if (openTotal === closeTotal) {
    return true;
  }

  if (closeTotal > openTotal) {
    return currentTotal >= openTotal && currentTotal < closeTotal;
  }

  // Operasional melewati tengah malam
  return currentTotal >= openTotal || currentTotal < closeTotal;
}

export function formatOperatingHours(open: string, close: string): string {
  if (open === "00:00" && (close === "23:59" || close === "24:00")) {
    return "Buka 24 Jam";
  }
  return `${open} – ${close} WIB`;
}
