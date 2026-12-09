import { FeaturedGrid } from "@/components/store/featured-grid";
import { NewBrandsCarousel } from "@/components/store/new-brands-carousel";
import { NewProductsSection } from "@/components/store/new-products-section";
import { CategoryDiscoveryBento } from "@/components/store/category-discovery-bento";
import { ShopReviews } from "@/components/store/shop-reviews";
import { ReassuranceStrip } from "@/components/store/reassurance-strip";

export const revalidate = 300;

export default function StoreHomePage() {
  return (
    <>
      {/* Chaque section est une bande de couleur pleine largeur. */}
      <NewBrandsCarousel />
      <CategoryDiscoveryBento />
      <FeaturedGrid />
      <NewProductsSection />
      <ShopReviews />
      <ReassuranceStrip />
    </>
  );
}
