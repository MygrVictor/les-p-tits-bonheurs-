import { getFeaturedStoreProducts } from "@/lib/storefront";
import { NewProductsCarousel } from "@/components/store/new-products-carousel";
import { SectionBand, SectionTitle, SectionButton } from "@/components/store/section-band";

/** Sélection de la page d'accueil : produits disponibles en premier. */
export async function FeaturedGrid() {
  const products = await getFeaturedStoreProducts(12);

  if (products.length === 0) return null;

  return (
    <SectionBand tone="blush">
      <SectionTitle>Les coups de cœur</SectionTitle>
      <NewProductsCarousel products={products} />
      <SectionButton href="/nouveautes">Voir tout</SectionButton>
    </SectionBand>
  );
}
