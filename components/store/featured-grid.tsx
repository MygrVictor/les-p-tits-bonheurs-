import { getFeaturedStoreProducts } from "@/lib/storefront";
import { ProductCard } from "@/components/store/product-card";
import { SectionBand, SectionTitle, SectionButton } from "@/components/store/section-band";

/** Sélection de la page d'accueil : produits disponibles en premier. */
export async function FeaturedGrid() {
  const products = await getFeaturedStoreProducts(8);

  if (products.length === 0) return null;

  return (
    <SectionBand tone="blush">
      <SectionTitle>Les coups de cœur</SectionTitle>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <SectionButton href="/nouveautes">Voir tout</SectionButton>
    </SectionBand>
  );
}
