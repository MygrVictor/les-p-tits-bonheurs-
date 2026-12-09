"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SafeImage } from "@/components/ui/image";

type Props = {
  href: string;
  family: string;
  title: string;
  images: string[];
  /** Couleur de fond quand la catégorie n'a pas (encore) de photo. */
  color: string;
  /** Classes de placement dans la grille (colonnes / lignes occupées). */
  className?: string;
  /** Grande tuile : titre plus grand. */
  large?: boolean;
};

const SLIDE_MS = 4000;

export function CategoryBentoTile({
  href,
  family,
  title,
  images,
  color,
  className = "",
  large = false,
}: Props) {
  const [current, setCurrent] = useState(0);
  const total = images.length;
  const hasImages = total > 0;

  useEffect(() => {
    if (total <= 1) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % total),
      SLIDE_MS,
    );
    return () => clearInterval(timer);
  }, [total]);

  return (
    <Link
      href={href}
      style={{ backgroundColor: color }}
      className={`group relative isolate overflow-hidden rounded-3xl ${className}`}
    >
      {images.map((src, i) => (
        <SafeImage
          key={src}
          src={src}
          alt={i === 0 ? `${family} — ${title}` : ""}
          fill
          className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          sizes={large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
        />
      ))}

      {!hasImages && (
        <>
          <span
            aria-hidden
            className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/50 transition-transform duration-700 group-hover:scale-110"
          />
          <span
            aria-hidden
            className="absolute right-16 top-14 h-16 w-16 rounded-full bg-white/40"
          />
        </>
      )}

      {hasImages && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
        <div className="min-w-0">
          <p
            className={`text-xs font-medium ${
              hasImages ? "text-white/80" : "text-ink/60"
            }`}
          >
            {family}
          </p>
          <p
            className={`font-serif leading-tight ${
              large ? "text-3xl sm:text-5xl" : "text-xl sm:text-3xl"
            } ${hasImages ? "text-white" : "text-ink"}`}
          >
            {title}
          </p>
        </div>
        <span
          aria-hidden
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition group-hover:bg-primary group-hover:text-white sm:h-11 sm:w-11 ${
            hasImages ? "bg-white text-ink" : "bg-ink text-white"
          }`}
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}
