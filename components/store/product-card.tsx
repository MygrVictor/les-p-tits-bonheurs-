import Link from "next/link";
import { SafeImage } from "@/components/ui/image";
import { Product } from "@/lib/catalog";
import { WishlistButton } from "@/components/store/wishlist-button";
import { QuickAddToCart } from "@/components/store/quick-add-to-cart";
import { formatProductName } from "@/lib/product-display";

export function ProductCard({ product }: Readonly<{ product: Product }>) {
  const display = formatProductName(product.name);
  const outOfStock = product.stock <= 0;
  const displayedPrice = product.salePrice ?? product.price;
  const hasDiscount =
    typeof product.salePrice === "number" && product.salePrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - displayedPrice / product.price) * 100)
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-sm transition duration-300 hover:shadow-lg">
      <Link href={`/produit/${product.id}`} className="block flex-1">
        <div className="relative aspect-square overflow-hidden bg-blush-50">
          <SafeImage
            src={product.images[0]}
            alt={display.title}
            width={800}
            height={1000}
            // Grille 2 col. mobile, 3 tablette, 4 desktop : sans `sizes`, un
            // écran Retina téléchargeait ~1920 px pour une carte de ~180 px.
            sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 30vw, 22vw"
            loading="lazy"
            placeholder="blur"
            blurDataURL="data:image/gif;base64,R0lGODlhAQABAAAAACw="
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${outOfStock ? "opacity-60" : ""}`}
          />
          <div className="absolute right-2.5 top-2.5">
            <WishlistButton
              productId={product.id}
              size={16}
              className="h-8 w-8 rounded-full bg-white/90 shadow-sm backdrop-blur-sm"
            />
          </div>
          {(outOfStock || hasDiscount) && (
            <span
              className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                outOfStock
                  ? "bg-neutral-800 text-white"
                  : "bg-primary text-white"
              }`}
            >
              {outOfStock ? "Épuisé" : `-${discountPercent} %`}
            </span>
          )}
        </div>
        <div className="space-y-1 px-3 pb-2 pt-3 sm:px-4">
          {display.type && (
            <p className="text-xs text-neutral-500">{display.type}</p>
          )}
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink sm:text-base">
            {display.title}
          </h3>
          {display.specs.length > 0 && (
            <p className="line-clamp-1 text-xs text-neutral-500">
              {display.specs.join(" · ")}
            </p>
          )}
          <div className="flex flex-wrap items-baseline gap-x-2 pt-1">
            <p
              className={`text-lg font-bold ${hasDiscount ? "text-primary" : "text-ink"}`}
            >
              {displayedPrice} €
            </p>
            {hasDiscount && (
              <p className="text-sm text-neutral-400 line-through">
                {product.price} €
              </p>
            )}
            {!outOfStock && product.stock <= 3 && (
              <p className="ml-auto text-xs font-medium text-amber-600">
                Plus que {product.stock}
              </p>
            )}
          </div>
        </div>
      </Link>
      <div className="px-3 pb-3 sm:px-4 sm:pb-4">
        <QuickAddToCart product={product} block />
      </div>
    </article>
  );
}
