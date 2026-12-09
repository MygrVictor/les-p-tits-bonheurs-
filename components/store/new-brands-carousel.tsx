"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/image";
import { newBrands } from "@/lib/new-brands";

/** Durée d'affichage d'une marque avant de passer à la suivante. */
const ROTATION_MS = 6500;

/**
 * Bandeau d'accueil : une grande photo pleine largeur par marque, son nom
 * centré en capitales et un lien. Les marques se fondent l'une dans
 * l'autre toutes seules (pause au survol).
 */
export function NewBrandsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = newBrands.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const autoPlay = count > 1 && !paused && !reducedMotion;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(
      () => setActiveIndex((i) => (i + 1) % count),
      ROTATION_MS,
    );
    return () => clearTimeout(timer);
  }, [autoPlay, activeIndex, count]);

  if (count === 0) return null;

  return (
    <section
      aria-label="Les marques de la boutique"
      className="relative ml-[calc(50%-50vw)] -mt-6 w-screen lg:-mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h2 className="sr-only">Les marques de la boutique</h2>

      <div className="relative h-[480px] overflow-hidden bg-ink sm:h-[560px] lg:h-[640px]">
        {newBrands.map((brand, index) => {
          const active = index === activeIndex;
          const photo = brand.banner ?? brand.images[0];

          return (
            <article
              key={brand.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {photo && (
                <SafeImage
                  src={photo}
                  alt=""
                  fill
                  priority={index === 0}
                  className={`object-cover transition-transform duration-[8000ms] ease-out ${
                    active ? "scale-105" : "scale-100"
                  }`}
                  style={{ objectPosition: brand.bannerPosition ?? "center" }}
                  sizes="100vw"
                />
              )}
              <div className="absolute inset-0 bg-black/35" />

              <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-6 text-center text-white">
                <h3
                  className={`font-serif text-5xl uppercase tracking-[0.1em] transition-all delay-200 duration-1000 sm:text-6xl lg:text-8xl ${
                    active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  {brand.name}
                </h3>
                {brand.tagline && (
                  <p
                    className={`text-sm font-medium uppercase tracking-[0.25em] text-white/90 transition-all delay-300 duration-1000 sm:text-base ${
                      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    {brand.tagline}
                  </p>
                )}
                <Link
                  href={brand.href}
                  tabIndex={active ? 0 : -1}
                  className={`mt-2 border-b-2 border-white pb-1 text-sm font-semibold uppercase tracking-[0.2em] transition-all delay-500 duration-1000 hover:border-primary hover:text-primary ${
                    active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  Découvrir
                </Link>
              </div>
            </article>
          );
        })}

        {count > 1 && (
          <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-2">
            {newBrands.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Voir ${item.name}`}
                aria-current={i === activeIndex}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === activeIndex ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
