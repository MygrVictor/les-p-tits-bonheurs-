import Link from "next/link";
import { SafeImage } from "@/components/ui/image";
import { newBrands } from "@/lib/new-brands";

/**
 * Blocs éditoriaux : pour chaque marque, une grande photo d'un côté et un
 * panneau de couleur avec le texte de l'autre. Le côté alterne.
 * Alimenté par lib/new-brands.ts (mêmes marques que le bandeau d'accueil).
 */
export function BrandStories() {
  const brands = newBrands.filter((brand) => brand.description);
  if (brands.length === 0) return null;

  return (
    <section
      aria-label="Nos marques"
      className="relative ml-[calc(50%-50vw)] w-screen"
    >
      {brands.map((brand, index) => {
        const photo = brand.storyImage ?? brand.images[1] ?? brand.images[0];
        const photoFirst = index % 2 === 0;
        return (
          <article
            key={brand.id}
            className="grid min-h-[420px] md:grid-cols-2 lg:min-h-[520px]"
          >
            <div
              className={`relative min-h-[320px] ${
                photoFirst ? "" : "md:order-2"
              }`}
            >
              {photo && (
                <SafeImage
                  src={photo}
                  alt={`${brand.name} — univers de la marque`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              )}
            </div>
            <div
              className="flex flex-col items-center justify-center gap-5 px-8 py-14 text-center text-white sm:px-16"
              style={{ backgroundColor: brand.panel ?? "#b0644f" }}
            >
              {brand.tagline && (
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/80">
                  {brand.tagline}
                </p>
              )}
              <h3 className="font-serif text-4xl uppercase tracking-[0.1em] sm:text-5xl">
                {brand.name}
              </h3>
              <p className="max-w-md text-base leading-relaxed text-white/90">
                {brand.description}
              </p>
              <Link
                href={brand.href}
                className="mt-2 border border-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-white hover:text-ink"
              >
                Découvrir
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
