"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  name: string;
}

export function ImageGallery({ images, name }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<number[]>([]);

  const handleImageError = (idx: number) => {
    setFailedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const activeSrc = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-sand bg-oat">
      {!failedIndices.includes(activeIndex) ? (
        <Image
          src={activeSrc}
          alt={`${name} - Foto ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
          onError={() => handleImageError(activeIndex)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-slate-warm">
          Foto {name}
        </div>
      )}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="absolute top-1/2 left-4 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-cream/90 text-espresso transition-colors hover:bg-cream"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Foto berikutnya"
            className="absolute top-1/2 right-4 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-cream/90 text-espresso transition-colors hover:bg-cream"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="absolute right-4 bottom-4 rounded-full bg-espresso/75 px-3 py-1 text-xs font-medium text-white">
            {activeIndex + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}
