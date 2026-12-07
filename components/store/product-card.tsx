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

  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/produit/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-blush-50 sm:aspect-[10/11]">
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
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${outOfStock ? "opacity-80" : ""}`}
          />
          <div className="absolute right-3 top-3">
            <WishlistButton
              productId={product.id}
              size={16}
              className="h-8 w-8 rounded-full bg-white/90 shadow-sm backdrop-blur-sm"
            />
          </div>
          <div className="absolute left-3 top-3">
            <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
              {product.isNew ? "Nouveauté" : "Sélection"}
            </span>
          </div>
        </div>
        <div className="space-y-1.5 p-3 sm:p-4">
          {display.type && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blush-600">
              {display.type}
            </p>
          )}
          <h3 className="line-clamp-2 font-serif text-lg leading-snug text-ink sm:text-xl">
            {display.title}
          </h3>
          {display.specs.length > 0 && (
            <p className="line-clamp-1 text-xs text-neutral-500">
              {display.specs.join(" · ")}
            </p>
          )}
          <div className="flex items-end justify-between gap-2 pt-1">
            <div className="flex items-baseline gap-2">
              <p className="text-base font-semibold text-ink sm:text-lg">
                {displayedPrice} €
              </p>
              {hasDiscount && (
                <p className="text-xs text-neutral-400 line-through sm:text-sm">
                  {product.price} €
                </p>
              )}
            </div>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                outOfStock
                  ? "text-neutral-400"
                  : product.stock <= 3
                    ? "text-amber-600"
                    : "text-emerald-600"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  outOfStock
                    ? "bg-neutral-300"
                    : product.stock <= 3
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                }`}
              />
              {outOfStock
                ? "Indisponible"
                : product.stock <= 3
                  ? `Plus que ${product.stock}`
                  : "En stock"}
            </span>
          </div>
        </div>
      </Link>
      <div className="flex items-center justify-between border-t border-neutral-100 px-3 py-2.5 sm:px-4 sm:py-3">
        <Link
          href={`/produit/${product.id}`}
          className="text-xs font-medium text-neutral-500 transition hover:text-ink"
        >
          Voir la fiche
        </Link>
        <QuickAddToCart product={product} />
      </div>
    </article>
  );
}
