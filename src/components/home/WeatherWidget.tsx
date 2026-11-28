"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Clock, Cloud, CloudRain, Sun, Thermometer } from "lucide-react";

interface WeatherData {
  temperature: number;
  weatherCode: number;
  fetchedAt: number;
}

const WEATHER_CACHE_KEY = "lokana-jepara-weather-v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

let cachedRaw: string | null = null;
let cachedParsed: WeatherData | null = null;

function subscribeMounted() {
  return () => {};
}

function subscribeWeather(callback: () => void) {
  window.addEventListener("lokana-weather-change", callback);
  return () => window.removeEventListener("lokana-weather-change", callback);
}

function getWeatherSnapshot(): WeatherData | null {
  try {
    const raw = sessionStorage.getItem(WEATHER_CACHE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as WeatherData;
    if (
      parsed &&
      typeof parsed.temperature === "number" &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS
    ) {
      cachedParsed = parsed;
      return cachedParsed;
    }
  } catch {
    // Ignore sessionStorage errors
  }
  cachedParsed = null;
  return null;
}

function getWeatherServerSnapshot(): WeatherData | null {
  return null;
}

function getWibClockAndHour(): { timeStr: string; hour: number } {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const hourStr = now.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    hour12: false,
  });
  return { timeStr: `${timeStr.replace(".", ":")} WIB`, hour: Number(hourStr) };
}

function describeWeather(
  code: number,
  hour: number
): { label: string; icon: "sun" | "cloud" | "rain" } {
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(
      code
    )
  ) {
    return { label: "Hujan / Gerimis", icon: "rain" };
  }

  if ([1, 2, 3, 45, 48].includes(code)) {
    return { label: "Cerah Berawan", icon: "cloud" };
  }

  if (hour >= 19 || hour < 5) {
    return { label: "Cerah Malam", icon: "sun" };
  }

  return { label: "Cerah", icon: "sun" };
}

export function WeatherWidget() {
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false
  );
  const weather = useSyncExternalStore(
    subscribeWeather,
    getWeatherSnapshot,
    getWeatherServerSnapshot
  );
  const [, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => t + 1);
    }, 30000);

    if (getWeatherSnapshot()) {
      return () => clearInterval(timer);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-6.5919&longitude=110.6686&current=temperature_2m,weather_code&timezone=Asia%2FJakarta",
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.current) {
          const fresh: WeatherData = {
            temperature: Math.round(json.current.temperature_2m),
            weatherCode: Number(json.current.weather_code ?? 1),
            fetchedAt: Date.now(),
          };
          try {
            const serialized = JSON.stringify(fresh);
            sessionStorage.setItem(WEATHER_CACHE_KEY, serialized);
            cachedRaw = serialized;
            cachedParsed = fresh;
            window.dispatchEvent(new Event("lokana-weather-change"));
          } catch {
            // Ignore storage quota
          }
        }
      })
      .catch(() => {
        // Silent graceful fallback
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const clock = mounted ? getWibClockAndHour() : null;
  const currentHour = clock?.hour ?? 12;
  const info = describeWeather(weather?.weatherCode ?? 1, currentHour);

  return (
    <div className="border-b border-border-sand bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 text-xs text-slate-warm sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-medium text-espresso">
          <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          <span>{clock ? `Jepara ${clock.timeStr}` : "Jepara WIB"}</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          {info.icon === "rain" ? (
            <CloudRain className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          ) : info.icon === "cloud" ? (
            <Cloud className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          )}
          <span>{info.label}</span>
          {weather && (
            <span className="inline-flex items-center gap-0.5 font-medium text-espresso">
              <Thermometer className="h-3 w-3 text-slate-warm" aria-hidden="true" />
              {weather.temperature}°C
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
