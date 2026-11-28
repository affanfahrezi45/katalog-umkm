import React from "react";
import { PriceHighlightItem } from "@/types/place";

interface PriceHighlightCardProps {
  title: string;
  items: PriceHighlightItem[];
}

export function PriceHighlightCard({ title, items }: PriceHighlightCardProps) {
  return (
    <section
      aria-labelledby="price-highlights-heading"
      className="border-t border-border-sand pt-8"
    >
      <h2
        id="price-highlights-heading"
        className="font-heading text-xl font-bold text-espresso"
      >
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-warm">
        Estimasi biaya riil sebelum berkunjung.
      </p>

      <ul className="mt-5 divide-y divide-border-sand rounded-2xl border border-border-sand bg-elevated px-5">
        {items.map((item) => (
          <li
            key={item.name}
            className="flex items-center justify-between gap-4 py-3.5"
          >
            <div>
              <p className="text-sm font-medium text-espresso sm:text-base">
                {item.name}
              </p>
              {item.note && (
                <p className="mt-0.5 text-xs text-slate-warm">{item.note}</p>
              )}
            </div>
            <span className="shrink-0 text-sm font-semibold text-sage sm:text-base">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
