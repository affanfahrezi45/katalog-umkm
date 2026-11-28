"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Compass, Send } from "lucide-react";
import {
  BEST_FOR_TAGS,
  BestForTag,
  JEPARA_AREAS,
  JeparaArea,
  PLACE_CATEGORIES,
  PlaceCategory,
} from "@/types/place";
import { Button } from "@/components/ui/Button";

interface FormState {
  name: string;
  category: PlaceCategory | "";
  area: JeparaArea | "";
  bestFor: BestForTag[];
  priceDetail: string;
  address: string;
  mapsUrl: string;
  whatsapp: string;
  instagram: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  category: "",
  area: "",
  bestFor: [],
  priceDetail: "",
  address: "",
  mapsUrl: "",
  whatsapp: "",
  instagram: "",
  description: "",
};

export function RegisterForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const toggleTag = (tag: BestForTag) => {
    setForm((prev) => {
      const exists = prev.bestFor.includes(tag);
      return {
        ...prev,
        bestFor: exists
          ? prev.bestFor.filter((t) => t !== tag)
          : [...prev.bestFor, tag],
      };
    });
    if (errors.bestFor) {
      setErrors((prev) => ({ ...prev, bestFor: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 3) {
      nextErrors.name = "Nama tempat minimal 3 karakter.";
    }
    if (!form.category) {
      nextErrors.category = "Pilih salah satu kategori.";
    }
    if (!form.area) {
      nextErrors.area = "Pilih area / kecamatan di Jepara.";
    }
    if (form.bestFor.length === 0) {
      nextErrors.bestFor = "Pilih minimal 1 tag Cocok Untuk.";
    }
    if (!form.priceDetail.trim()) {
      nextErrors.priceDetail = "Isi kisaran harga atau HTM dalam nominal Rupiah.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Alamat lengkap wajib diisi.";
    }
    if (
      form.mapsUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.mapsUrl.trim())
    ) {
      nextErrors.mapsUrl =
        "Tautan Google Maps harus diawali http:// atau https://";
    }
    if (!form.whatsapp.trim() && !form.instagram.trim()) {
      nextErrors.whatsapp =
        "Isi minimal salah satu kontak: WhatsApp atau Instagram.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData(form);
  };

  if (submittedData) {
    return (
      <div className="rounded-3xl border border-border-sand bg-oat/70 p-7 text-center sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-sage">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-heading text-2xl font-bold text-espresso">
          Usulan Tempat Berhasil Dikirim!
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-warm">
          Terima kasih telah berkontribusi memperkaya direktori{" "}
          <strong className="text-espresso">Lokana Jepara</strong>. Tim kurasi
          kami akan meninjau data{" "}
          <strong className="text-espresso">{submittedData.name}</strong> (
          {submittedData.category} · {submittedData.area}) sebelum dipublikasikan.
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-border-sand bg-cream p-4 text-left text-xs text-slate-warm space-y-1.5">
          <p>
            <strong className="text-espresso">Nama:</strong> {submittedData.name}
          </p>
          <p>
            <strong className="text-espresso">Kategori &amp; Area:</strong>{" "}
            {submittedData.category} — {submittedData.area}
          </p>
          <p>
            <strong className="text-espresso">Cocok Untuk:</strong>{" "}
            {submittedData.bestFor.join(", ")}
          </p>
          <p>
            <strong className="text-espresso">Harga:</strong>{" "}
            {submittedData.priceDetail}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              setForm(INITIAL_FORM);
              setSubmittedData(null);
            }}
          >
            Daftarkan Tempat Lain
          </Button>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Eksplorasi</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-border-sand bg-oat/60 p-6 sm:p-8"
    >
      {/* Nama Tempat */}
      <div>
        <label
          htmlFor="reg-name"
          className="block text-sm font-semibold text-espresso"
        >
          Nama Tempat / UMKM <span className="text-pastel-peach-text">*</span>
        </label>
        <input
          id="reg-name"
          type="text"
          value={form.name}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: undefined });
          }}
          placeholder="Contoh: Warung Pindang Serani Mbak Yuni"
          className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1.5 text-xs text-pastel-peach-text">{errors.name}</p>
        )}
      </div>

      {/* Kategori & Area */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-category"
            className="block text-sm font-semibold text-espresso"
          >
            Kategori <span className="text-pastel-peach-text">*</span>
          </label>
          <select
            id="reg-category"
            value={form.category}
            onChange={(e) => {
              setForm({
                ...form,
                category: e.target.value as PlaceCategory | "",
              });
              if (errors.category) setErrors({ ...errors, category: undefined });
            }}
            className="mt-2 w-full cursor-pointer rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso focus:border-sage focus:outline-none"
          >
            <option value="">Pilih kategori...</option>
            {PLACE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-pastel-peach-text">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-area"
            className="block text-sm font-semibold text-espresso"
          >
            Area / Zona Jepara <span className="text-pastel-peach-text">*</span>
          </label>
          <select
            id="reg-area"
            value={form.area}
            onChange={(e) => {
              setForm({ ...form, area: e.target.value as JeparaArea | "" });
              if (errors.area) setErrors({ ...errors, area: undefined });
            }}
            className="mt-2 w-full cursor-pointer rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso focus:border-sage focus:outline-none"
          >
            <option value="">Pilih area di Jepara...</option>
            {JEPARA_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
          {errors.area && (
            <p className="mt-1.5 text-xs text-pastel-peach-text">{errors.area}</p>
          )}
        </div>
      </div>

      {/* Tag Cocok Untuk */}
      <div>
        <span className="block text-sm font-semibold text-espresso">
          Cocok Untuk (Pilih satu atau lebih){" "}
          <span className="text-pastel-peach-text">*</span>
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {BEST_FOR_TAGS.map((tag) => {
            const active = form.bestFor.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-sage text-white"
                    : "border border-border-sand bg-cream text-slate-warm hover:text-espresso"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
        {errors.bestFor && (
          <p className="mt-1.5 text-xs text-pastel-peach-text">
            {errors.bestFor}
          </p>
        )}
      </div>

      {/* Kisaran Harga Nominal */}
      <div>
        <label
          htmlFor="reg-price-detail"
          className="block text-sm font-semibold text-espresso"
        >
          {form.category === "Wisata Alam"
            ? "Harga Tiket Masuk / HTM (Nominal)"
            : "Kisaran Harga Menu / Produk (Nominal)"}{" "}
          <span className="text-pastel-peach-text">*</span>
        </label>
        <input
          id="reg-price-detail"
          type="text"
          value={form.priceDetail}
          onChange={(e) => {
            setForm({ ...form, priceDetail: e.target.value });
            if (errors.priceDetail)
              setErrors({ ...errors, priceDetail: undefined });
          }}
          placeholder={
            form.category === "Wisata Alam"
              ? "Contoh: HTM Rp 10.000"
              : "Contoh: Rp 15.000 - Rp 35.000"
          }
          className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
        />
        {errors.priceDetail && (
          <p className="mt-1.5 text-xs text-pastel-peach-text">
            {errors.priceDetail}
          </p>
        )}
      </div>

      {/* Alamat & Google Maps */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="reg-address"
            className="block text-sm font-semibold text-espresso"
          >
            Alamat Lengkap di Jepara{" "}
            <span className="text-pastel-peach-text">*</span>
          </label>
          <input
            id="reg-address"
            type="text"
            value={form.address}
            onChange={(e) => {
              setForm({ ...form, address: e.target.value });
              if (errors.address) setErrors({ ...errors, address: undefined });
            }}
            placeholder="Contoh: Jl. Pantai Tirto Samodra, Bandengan, Jepara"
            className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
          />
          {errors.address && (
            <p className="mt-1.5 text-xs text-pastel-peach-text">
              {errors.address}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-maps"
            className="block text-sm font-semibold text-espresso"
          >
            Tautan Google Maps
          </label>
          <input
            id="reg-maps"
            type="url"
            value={form.mapsUrl}
            onChange={(e) => {
              setForm({ ...form, mapsUrl: e.target.value });
              if (errors.mapsUrl) setErrors({ ...errors, mapsUrl: undefined });
            }}
            placeholder="https://maps.google.com/?q=..."
            className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
          />
          {errors.mapsUrl && (
            <p className="mt-1.5 text-xs text-pastel-peach-text">
              {errors.mapsUrl}
            </p>
          )}
        </div>
      </div>

      {/* Kontak WhatsApp & Instagram */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-wa"
            className="block text-sm font-semibold text-espresso"
          >
            Nomor WhatsApp
          </label>
          <input
            id="reg-wa"
            type="tel"
            value={form.whatsapp}
            onChange={(e) => {
              setForm({ ...form, whatsapp: e.target.value });
              if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
            }}
            placeholder="Contoh: 081234567890"
            className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="reg-ig"
            className="block text-sm font-semibold text-espresso"
          >
            Username Instagram
          </label>
          <input
            id="reg-ig"
            type="text"
            value={form.instagram}
            onChange={(e) => {
              setForm({ ...form, instagram: e.target.value });
              if (errors.whatsapp) setErrors({ ...errors, whatsapp: undefined });
            }}
            placeholder="Contoh: @lokanajepara"
            className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
          />
        </div>
      </div>
      {errors.whatsapp && (
        <p className="-mt-3 text-xs text-pastel-peach-text">{errors.whatsapp}</p>
      )}

      {/* Deskripsi Singkat */}
      <div>
        <label
          htmlFor="reg-desc"
          className="block text-sm font-semibold text-espresso"
        >
          Deskripsi Singkat &amp; Menu/Daya Tarik Andalan
        </label>
        <textarea
          id="reg-desc"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Ceritakan keunikan tempat, suasana, atau menu andalan yang wajib dicoba pengunjung..."
          className="mt-2 w-full rounded-xl border border-border-sand bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-slate-warm/70 focus:border-sage focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-end pt-2">
        <Button type="submit" size="lg">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Kirim Usulan Tempat</span>
        </Button>
      </div>
    </form>
  );
}
