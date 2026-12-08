"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/store/product-card";
import type { Product } from "@/lib/catalog";

export function NewProductsCarousel({
  products,
}: Readonly<{ products: Product[] }>) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.querySelector("article")?.offsetWidth ?? 260;
    const gap = 16;
    track.scrollBy({
      left: direction === "right" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  }

  if (products.length === 0) return null;

  return (
    <div className="relative">
      {/* Boutons navigation */}
      <button
        onClick={() => scroll("left")}
        aria-label="Précédent"
        className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white p-2 shadow-md transition hover:bg-blush-50 sm:flex"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => scroll("right")}
        aria-label="Suivant"
        className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white p-2 shadow-md transition hover:bg-blush-50 sm:flex"
      >
        <ChevronRight size={20} />
      </button>

      {/* Piste scrollable */}
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[60vw] max-w-[260px] shrink-0 sm:w-[260px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
