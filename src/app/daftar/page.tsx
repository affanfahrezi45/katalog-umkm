import React from "react";
import type { Metadata } from "next";
import { RegisterForm } from "@/components/daftar/RegisterForm";

export const metadata: Metadata = {
  title: "Daftarkan Tempat",
  description:
    "Usulkan UMKM lokal, kuliner, kafe, atau destinasi wisata baru di Kabupaten Jepara ke direktori Lokana Jepara.",
};

export default function DaftarPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 border-b border-border-sand pb-6">
        <h1 className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
          Daftarkan UMKM atau Tempat Wisata
        </h1>
        <p className="mt-1.5 text-sm text-slate-warm sm:text-base">
          Bantu warga dan wisatawan menemukan tempat menarik di Kabupaten Jepara.
          Isi detail di bawah ini untuk proses kurasi.
        </p>
      </div>

      <RegisterForm />
    </div>
  );
}
