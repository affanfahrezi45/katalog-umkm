import React from "react";
import { WeatherWidget } from "@/components/home/WeatherWidget";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { ItinerarySection } from "@/components/home/ItinerarySection";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <WeatherWidget />
      <HeroSection />
      <CategoryGrid />
      <FeaturedSection />
      <ItinerarySection limit={2} />
      <CtaBanner />
    </>
  );
}
