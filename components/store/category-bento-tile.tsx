"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/image";

type Props = {
  href: string;
  family: string;
  title: string;
  images: string[];
  /** Couleur de fond quand la catégorie n'a pas (encore) de photo. */
  color: string;
  /** Rang dans la grille : décale l'apparition au défilement. */
  index?: number;
};

const SLIDE_MS = 4000;

export function CategoryBentoTile({
  href,
  family,
  title,
  images,
  color,
  index = 0,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  // Visible par défaut (rendu serveur, sans JS) ; les tuiles hors écran
  // sont masquées puis apparaissent quand on arrive dessus.
  const [revealed, setRevealed] = useState(true);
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setRevealed(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      style={{
        backgroundColor: color,
        transitionDelay: revealed ? `${(index % 3) * 90}ms` : "0ms",
      }}
      className={`group relative isolate aspect-[4/5] overflow-hidden transition duration-700 ${
        revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {images.map((src, i) => (
        <SafeImage
          key={src}
          src={src}
          alt={i === 0 ? `${family} — ${title}` : ""}
          fill
          className={`object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width: 1024px) 50vw, 33vw"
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/45 transition-colors duration-500 group-hover:from-black/60 group-hover:to-black/60" />
      )}

      {/* Cadre fin qui se dessine au survol */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-3 border opacity-0 transition duration-500 group-hover:inset-4 group-hover:opacity-100 ${
          "border-white/70"
        }`}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/85">
          {family}
        </p>
        <p className="font-serif text-2xl uppercase leading-tight tracking-[0.08em] sm:text-4xl">
          {title}
        </p>
        <span className="mt-1 border-b border-white/0 pb-0.5 text-xs font-semibold uppercase tracking-[0.2em] opacity-0 transition-all duration-500 group-hover:border-white group-hover:opacity-100">
          Découvrir
        </span>
      </div>
    </Link>
  );
}
