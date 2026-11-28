"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Coordinates } from "@/utils/distanceUtils";

type LocationStatus = "idle" | "loading" | "granted" | "denied" | "unsupported";

interface LocationContextValue {
  userLocation: Coordinates | null;
  status: LocationStatus;
  errorMessage: string | null;
  requestLocation: () => void;
  clearLocation: () => void;
}

const LocationContext = createContext<LocationContextValue>({
  userLocation: null,
  status: "idle",
  errorMessage: null,
  requestLocation: () => {},
  clearLocation: () => {},
});

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchPosition = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus("unsupported");
      setErrorMessage("Browser tidak mendukung fitur GPS.");
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setStatus("granted");
        setErrorMessage(null);
      },
      (err) => {
        setStatus("denied");
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMessage("Izin lokasi ditolak. Menampilkan estimasi dari Alun-Alun Jepara.");
        } else {
          setErrorMessage("Gagal mendeteksi lokasi GPS saat ini.");
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 300000, // Cache posisi GPS 5 menit
      }
    );
  };

  // Cek apakah pengguna sudah pernah mengizinkan lokasi agar langsung aktif tanpa popup baru
  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.permissions) return;
    let active = true;

    navigator.permissions
      .query({ name: "geolocation" })
      .then((perm) => {
        if (active && perm.state === "granted") {
          fetchPosition();
        }
      })
      .catch(() => {
        // Ignore browser permission query errors
      });

    return () => {
      active = false;
    };
  }, []);

  const clearLocation = () => {
    setUserLocation(null);
    setStatus("idle");
    setErrorMessage(null);
  };

  return (
    <LocationContext.Provider
      value={{
        userLocation,
        status,
        errorMessage,
        requestLocation: fetchPosition,
        clearLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useUserLocation() {
  return useContext(LocationContext);
}
