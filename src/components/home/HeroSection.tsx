"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/explore?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/explore");
    }
  };

  return (
    <section className="border-b border-[#E5D3C0] bg-gradient-to-b from-[#FAF5F0] to-[#F3E9DE] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Direktori Terkurasi Kabupaten Jepara
        </p>

        <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-5xl sm:leading-[1.15]">
          Temukan Sudut Terbaik Bumi Kartini
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-warm">
          Kuliner pesisir, kedai kopi, wisata alam, dan sentra kerajinan asli
          Jepara dalam satu direktori yang rapi.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-xl flex-col gap-2.5 rounded-2xl border border-[#DFC7B0] bg-elevated p-2 sm:flex-row sm:items-center sm:rounded-full"
        >
          <div className="flex flex-1 items-center gap-3 pl-3 sm:pl-4">
            <Search
              className="h-4 w-4 shrink-0 text-slate-warm"
              aria-hidden="true"
            />
            <label htmlFor="hero-search" className="sr-only">
              Cari tempat, kuliner, atau area di Jepara
            </label>
            <input
              id="hero-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Pindang Serani, Bandengan, atau kafe..."
              className="w-full bg-transparent py-2 text-sm text-espresso placeholder:text-slate-warm focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-sage px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            Cari
          </button>
        </form>
      </div>
    </section>
  );
}
