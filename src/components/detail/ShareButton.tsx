"use client";

import React, { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";

interface DetailActionsProps {
  placeName: string;
  slug: string;
}

export function DetailActions({ placeName, slug }: DetailActionsProps) {
  const [copied, setCopied] = useState(false);

  const getDetailUrl = () =>
    typeof window !== "undefined"
      ? `${window.location.origin}/explore/${slug}`
      : `/explore/${slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getDetailUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleShareWhatsApp = () => {
    const text = `Cek tempat ini di Jepara yuk: ${placeName} - ${getDetailUrl()}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-sand bg-elevated px-4 py-2 text-xs font-medium text-espresso transition-colors hover:bg-oat sm:text-sm"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-sage" aria-hidden="true" />
            <span>Tautan disalin!</span>
          </>
        ) : (
          <>
            <Link2 className="h-4 w-4 text-slate-warm" aria-hidden="true" />
            <span>Salin Tautan</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleShareWhatsApp}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-sage-hover sm:text-sm"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Bagikan WA</span>
      </button>
    </div>
  );
}
