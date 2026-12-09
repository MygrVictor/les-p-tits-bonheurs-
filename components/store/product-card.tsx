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

  const second = product.images[1];

  return (
    <article className="group flex flex-col">
      <div className="relative">
      <Link href={`/produit/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-blush-100">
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
            className={`h-full w-full object-cover transition duration-700 ${
              second ? "group-hover:opacity-0" : "group-hover:scale-105"
            } ${outOfStock ? "opacity-60" : ""}`}
          />
          {second && (
            <SafeImage
              src={second}
              alt=""
              width={800}
              height={1000}
              sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 30vw, 22vw"
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100 ${outOfStock ? "opacity-0" : ""}`}
            />
          )}
          <div className="absolute right-2.5 top-2.5">
            <WishlistButton
              productId={product.id}
              size={16}
              className="h-8 w-8 bg-white/90 backdrop-blur-sm"
            />
          </div>
          {(outOfStock || hasDiscount) && (
            <span
              className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] ${
                outOfStock
                  ? "bg-ink text-white"
                  : "bg-primary text-white"
              }`}
            >
              {outOfStock ? "Épuisé" : `-${discountPercent} %`}
            </span>
          )}
        </div>
      </Link>
      <div className="orb-reveal absolute bottom-3 right-3">
        <QuickAddToCart product={product} plus />
      </div>
      </div>
      <Link href={`/produit/${product.id}`} className="block flex-1">
        <div className="space-y-1 pb-3 pt-3">
          {display.type && (
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {display.type}
            </p>
          )}
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink sm:text-[15px]">
            {display.title}
          </h3>
          {display.specs.length > 0 && (
            <p className="line-clamp-1 text-xs text-neutral-500">
              {display.specs.join(" · ")}
            </p>
          )}
          <div className="flex flex-wrap items-baseline gap-x-2 pt-0.5">
            <p
              className={`text-sm font-normal tracking-wide ${hasDiscount ? "text-primary" : "text-ink"}`}
            >
              {displayedPrice.toFixed(2).replace(".", ",")} €
            </p>
            {hasDiscount && (
              <p className="text-sm text-neutral-400 line-through">
                {product.price.toFixed(2).replace(".", ",")} €
              </p>
            )}
          </div>
          {!outOfStock && product.stock <= 3 && (
            <p className="text-xs font-medium text-amber-600">
              Plus que {product.stock}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
