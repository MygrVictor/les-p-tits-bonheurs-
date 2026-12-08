"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SafeImage } from "@/components/ui/image";
import { newBrands } from "@/lib/new-brands";

/** Durée d'affichage d'une marque avant de passer à la suivante. */
const ROTATION_MS = 6500;

/**
 * Vitrine des marques en haut de l'accueil : un grand décor coloré par
 * marque, son nom en grand, et un collage de photos (arche + deux
 * polaroïds). Les marques se fondent l'une dans l'autre toutes seules.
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

  const go = (delta: number) => setActiveIndex((i) => (i + delta + count) % count);

  return (
    <section
      aria-label="Les marques de la boutique"
      className="space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          ✦ Coups de cœur
        </p>
        <h2 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
          Les marques qu&apos;on aime
        </h2>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
        {/* Toutes les marques sont empilées dans la même case : la hauteur suit la plus grande. */}
        <div className="grid">
          {newBrands.map((brand, index) => {
            const active = index === activeIndex;
            const [mainPhoto, polaroidA, polaroidB] = brand.images;
            const positions = brand.imagePositions ?? [];
            const position = (i: number) => ({
              objectPosition: positions[i] ?? "center",
            });

            return (
              <article
                key={brand.id}
                aria-hidden={!active}
                className={`relative col-start-1 row-start-1 grid min-h-[640px] overflow-hidden transition-opacity duration-700 sm:min-h-[560px] lg:min-h-[540px] lg:grid-cols-12 ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                style={{ backgroundColor: brand.accent ?? "#fdecef" }}
              >
                {/* Décor : grandes bulles de lumière */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/60 blur-3xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-32 right-1/3 h-80 w-80 rounded-full bg-white/40 blur-3xl"
                />

                {/* Texte */}
                <div className="relative z-10 flex flex-col justify-center gap-5 px-6 pb-4 pt-8 sm:px-10 lg:col-span-6 lg:py-14 lg:pl-14">
                  {brand.tagline && (
                    <span
                      className={`inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary shadow-sm transition-all duration-700 ${
                        active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                      }`}
                    >
                      ✦ {brand.tagline}
                    </span>
                  )}

                  <h3
                    className={`font-brand text-5xl font-bold italic leading-[0.95] text-ink transition-all delay-100 duration-700 sm:text-6xl lg:text-7xl ${
                      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    {brand.name}
                  </h3>

                  {brand.description && (
                    <p
                      className={`max-w-md text-sm leading-relaxed text-ink/70 transition-all delay-200 duration-700 sm:text-base ${
                        active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      }`}
                    >
                      {brand.description}
                    </p>
                  )}

                  <Link
                    href={brand.href}
                    tabIndex={active ? 0 : -1}
                    className={`group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all delay-300 duration-700 hover:bg-primary ${
                      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    Découvrir
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                {/* Collage : arche + deux polaroïds */}
                <div className="relative z-0 min-h-[340px] lg:col-span-6 lg:min-h-0">
                  {mainPhoto && (
                    <div
                      className={`absolute bottom-0 right-[8%] top-4 w-[56%] overflow-hidden rounded-t-[999px] bg-white/50 shadow-xl transition-all duration-1000 lg:top-10 ${
                        active ? "translate-y-0 scale-100" : "translate-y-6 scale-95"
                      }`}
                    >
                      <SafeImage
                        src={mainPhoto}
                        alt={`${brand.name} — univers de la marque`}
                        fill
                        className="object-cover"
                        style={position(0)}
                        sizes="(max-width: 1024px) 50vw, 30vw"
                        priority={index === 0}
                      />
                    </div>
                  )}

                  {polaroidA && (
                    <div
                      className={`absolute left-[2%] top-[10%] aspect-[4/5] w-[34%] -rotate-6 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl transition-all delay-200 duration-1000 lg:left-[0%] ${
                        active ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                      }`}
                    >
                      <SafeImage
                        src={polaroidA}
                        alt={`${brand.name} — photo 2`}
                        fill
                        className="object-cover"
                        style={position(1)}
                        sizes="(max-width: 1024px) 34vw, 18vw"
                      />
                    </div>
                  )}

                  {polaroidB && (
                    <div
                      className={`absolute bottom-[14%] right-[1%] aspect-square w-[30%] rotate-6 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl transition-all delay-300 duration-1000 ${
                        active ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                      }`}
                    >
                      <SafeImage
                        src={polaroidB}
                        alt={`${brand.name} — photo 3`}
                        fill
                        className="object-cover"
                        style={position(2)}
                        sizes="(max-width: 1024px) 30vw, 16vw"
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Flèches + pastilles */}
        {count > 1 && (
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-full bg-white/70 p-1.5 pr-4 shadow-sm backdrop-blur sm:left-8 lg:bottom-7 lg:left-12">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Marque précédente"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition hover:bg-blush-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Marque suivante"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition hover:bg-blush-100"
            >
              <ChevronRight size={18} />
            </button>
            <div className="ml-1 flex items-center gap-1.5">
              {newBrands.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Voir ${item.name}`}
                  aria-current={i === activeIndex}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === activeIndex
                      ? "w-7 bg-ink"
                      : "w-2 bg-ink/25 hover:bg-ink/50"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
