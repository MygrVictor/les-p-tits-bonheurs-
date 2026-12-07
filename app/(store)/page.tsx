import { FeaturedGrid } from "@/components/store/featured-grid";
import { NewBrandsCarousel } from "@/components/store/new-brands-carousel";
import { NewProductsSection } from "@/components/store/new-products-section";
import { CategoryDiscoveryBento } from "@/components/store/category-discovery-bento";
import { BentoBoutique } from "@/components/store/bento-boutique";
import { ReassuranceStrip } from "@/components/store/reassurance-strip";

export const revalidate = 300;

export default function StoreHomePage() {
  return (
    <div className="space-y-8">
      <NewBrandsCarousel />
      <ReassuranceStrip />
      <CategoryDiscoveryBento />
      <NewProductsSection />
      <FeaturedGrid />
      <BentoBoutique />
    </div>
  );
}
