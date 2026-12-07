"use client";

import { useState } from "react";
import { SafeImage } from "@/components/ui/image";

/** Galerie de la fiche produit : grande photo + vignettes cliquables. */
export function ProductGallery({
  images,
  alt,
}: Readonly<{ images: string[]; alt: string }>) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-3xl bg-blush-50 text-sm text-neutral-400">
        Photo à venir
      </div>
    );
  }

  return (
    <div className="space-y-3 lg:sticky lg:top-28">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush-50 shadow-soft">
        <SafeImage
          key={current}
          src={current}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <ul className="flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Voir la photo ${index + 1}`}
                aria-current={index === active}
                className={`relative block h-20 w-16 overflow-hidden rounded-xl border-2 transition ${
                  index === active
                    ? "border-ink"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <SafeImage
                  src={image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
