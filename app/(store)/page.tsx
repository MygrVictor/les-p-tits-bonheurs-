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
      <div className="space-y-10 lg:space-y-14">
        <NewBrandsCarousel />
        <CategoryDiscoveryBento />
        <FeaturedGrid />
        <NewProductsSection />
        <ShopReviews />
      </div>
      {/* Hors du space-y : sa marge négative doit rester appliquée. */}
      <ReassuranceStrip />
    </>
  );
}
