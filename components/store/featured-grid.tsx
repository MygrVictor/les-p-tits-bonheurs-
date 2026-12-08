import { getFeaturedStoreProducts } from "@/lib/storefront";
import { ProductCard } from "@/components/store/product-card";
import { SectionBand } from "@/components/store/section-band";

/** Sélection de la page d'accueil : produits disponibles en premier. */
export async function FeaturedGrid() {
  const products = await getFeaturedStoreProducts(8);

  if (products.length === 0) return null;

  return (
    <SectionBand tone="blush">
      <h2 className="font-serif text-3xl text-ink sm:text-4xl">
        Les coups de cœur
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </SectionBand>
  );
}
