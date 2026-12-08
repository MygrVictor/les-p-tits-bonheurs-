"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/ui/image";
import { newBrands } from "@/lib/new-brands";

/** Durée d'affichage d'une marque avant de passer à la suivante. */
const ROTATION_MS = 7000;

/**
 * Vitrine des marques en haut de l'accueil : panneau texte (logo, accroche,
 * bouton) + mosaïque de photos, qui défile d'une marque à l'autre.
 */
export function NewBrandsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const autoPlay = newBrands.length > 1 && !paused && !reducedMotion;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(
      () => setActiveIndex((i) => (i + 1) % newBrands.length),
      ROTATION_MS,
    );
    return () => clearTimeout(timer);
  }, [autoPlay, activeIndex]);

  if (newBrands.length === 0) return null;

  const brand = newBrands[activeIndex] ?? newBrands[0];
  const [mainPhoto, topPhoto, bottomPhoto] = brand.images;
  const positions = brand.imagePositions ?? [];
  const position = (i: number) => ({ objectPosition: positions[i] ?? "center" });

  return (
    <section
      className="space-y-5"
      aria-label="Nos marques"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            ✦ Coup de cœur de la boutique
          </p>
          <h2 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
            Nos marques
          </h2>
        </div>
        <p className="max-w-sm text-sm text-neutral-500">
          Des créateurs et des maisons choisis un par un, à retrouver en
          boutique et ici.
        </p>
      </div>

      <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-blush-100 lg:grid lg:grid-cols-12">
        {/* Mosaïque de photos */}
        <div
          key={`photos-${brand.id}`}
          className="grid h-[300px] grid-cols-5 grid-rows-2 gap-1.5 p-1.5 sm:h-[400px] lg:order-2 lg:col-span-7 lg:h-[540px]"
        >
          {mainPhoto && (
            <div className="relative col-span-3 row-span-2 animate-brand-photo-in overflow-hidden rounded-[1.5rem] bg-neutral-100">
              <SafeImage
                src={mainPhoto}
                alt={`${brand.name} — univers de la marque`}
                fill
                className="object-cover"
                style={position(0)}
                sizes="(max-width: 1024px) 60vw, 36vw"
                priority={activeIndex === 0}
              />
            </div>
          )}
          {topPhoto && (
            <div className="relative col-span-2 animate-brand-photo-in overflow-hidden rounded-[1.5rem] bg-neutral-100 [animation-delay:120ms]">
              <SafeImage
                src={topPhoto}
                alt={`${brand.name} — photo 2`}
                fill
                className="object-cover"
                style={position(1)}
                sizes="(max-width: 1024px) 40vw, 24vw"
              />
            </div>
          )}
          {bottomPhoto && (
            <div className="relative col-span-2 animate-brand-photo-in overflow-hidden rounded-[1.5rem] bg-neutral-100 [animation-delay:240ms]">
              <SafeImage
                src={bottomPhoto}
                alt={`${brand.name} — photo 3`}
                fill
                className="object-cover"
                style={position(2)}
                sizes="(max-width: 1024px) 40vw, 24vw"
              />
            </div>
          )}
        </div>

        {/* Panneau texte */}
        <div
          key={`text-${brand.id}`}
          className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:order-1 lg:col-span-5"
          style={{ backgroundColor: brand.accent ?? "#fdecef" }}
        >
          <div className="animate-brand-in space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/50">
              Marque {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(newBrands.length).padStart(2, "0")}
            </p>

            {brand.logo && (
              <div className="relative h-24 w-56 overflow-hidden rounded-2xl bg-white shadow-sm">
                <SafeImage
                  src={brand.logo}
                  alt={`Logo ${brand.name}`}
                  fill
                  className="object-contain"
                  style={{ transform: `scale(${brand.logoScale ?? 1})` }}
                  sizes="224px"
                />
              </div>
            )}

            <div>
              <h3 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
                {brand.name}
              </h3>
              {brand.tagline && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  {brand.tagline}
                </p>
              )}
            </div>

            {brand.description && (
              <p className="max-w-md text-sm leading-relaxed text-ink/70 sm:text-base">
                {brand.description}
              </p>
            )}

            <Link
              href={brand.href}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
            >
              Découvrir la collection
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Sélecteur de marque avec barre de progression */}
      {newBrands.length > 1 && (
        <div className="flex gap-3">
          {newBrands.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Voir ${item.name}`}
                aria-current={isActive}
                className="group flex-1 text-left"
              >
                <span
                  className={`block truncate text-xs font-semibold uppercase tracking-widest transition ${
                    isActive
                      ? "text-ink"
                      : "text-neutral-400 group-hover:text-neutral-600"
                  }`}
                >
                  {item.name}
                </span>
                <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-neutral-200">
                  <span
                    key={isActive ? `run-${activeIndex}` : "idle"}
                    className={`block h-full origin-left bg-primary ${
                      isActive && autoPlay ? "animate-[brand-progress_7s_linear_forwards]" : ""
                    }`}
                    style={
                      isActive && !autoPlay
                        ? { transform: "scaleX(1)" }
                        : isActive
                          ? undefined
                          : { transform: "scaleX(0)" }
                    }
                  />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
