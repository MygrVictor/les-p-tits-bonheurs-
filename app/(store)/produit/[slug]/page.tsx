import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, ShieldCheck, Gift } from "lucide-react";
import { ProductGallery } from "@/components/store/product-gallery";
import { ProductGrid } from "@/components/store/product-grid";
import { formatProductName } from "@/lib/product-display";
import { getProductById } from "@/lib/catalog";
import { slugSchema } from "@/lib/validations/catalog";
import { prisma } from "@/lib/prisma";
import { AddToCartActions } from "@/components/store/add-to-cart";
import { WishlistButton } from "@/components/store/wishlist-button";
import { ProductReviews } from "@/components/store/product-reviews";

// ISR : page servie depuis le cache, régénérée au plus toutes les 5 min et
// immédiatement après une synchro Hiboutik / une édition admin
// (revalidateCatalog). Le stock est de toute façon revérifié au paiement.
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

/** Une seule requête par rendu, partagée entre generateMetadata et la page. */
const findActiveProduct = cache((slug: string) =>
  prisma.product.findFirst({
    where: {
      OR: [{ slug }, { id: slug }],
      status: "ACTIVE",
    },
    include: {
      brand: { select: { name: true } },
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          parent: { select: { name: true, slug: true } },
        },
      },
    },
  }),
);

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string");
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await findActiveProduct(params.slug);

  if (!product) return { title: "Produit introuvable" };

  const images = toStringArray(product.images);
  const price = ((product.salePrice ?? product.price) / 100).toFixed(2);

  return {
    title: `${product.name} — Les P'tits Bonheurs`,
    description: product.description.slice(0, 155),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 155),
      images: images
        .slice(0, 1)
        .map((img) => ({ url: img, width: 800, height: 1000 })),
      type: "website",
    },
    other: {
      "product:price:amount": price,
      "product:price:currency": "EUR",
    },
  };
}

export default async function ProductPage({
  params,
}: Readonly<{ params: { slug: string } }>) {
  const parsed = slugSchema.safeParse({ slug: params.slug });
  if (!parsed.success) {
    notFound();
  }

  const dbProduct = await findActiveProduct(parsed.data.slug);

  const staticProduct = getProductById(parsed.data.slug);
  const product =
    dbProduct !== null
      ? {
          id: dbProduct.slug,
          name: dbProduct.name,
          description: dbProduct.description,
          images: toStringArray(dbProduct.images),
          price: dbProduct.price / 100,
          salePrice: dbProduct.salePrice ? dbProduct.salePrice / 100 : null,
          brandName: dbProduct.brand.name,
          categoryName: dbProduct.category.name,
          categorySlug: dbProduct.category.slug,
          parentCategory: dbProduct.category.parent,
          stock: dbProduct.stock,
        }
      : staticProduct
        ? {
            id: staticProduct.id,
            name: staticProduct.name,
            description: staticProduct.description,
            images: staticProduct.images,
            price: staticProduct.price,
            salePrice: staticProduct.salePrice ?? null,
            brandName: staticProduct.brandId,
            categoryName: staticProduct.categoryId,
            categorySlug: null as string | null,
            parentCategory: null as { name: string; slug: string } | null,
            stock: staticProduct.stock,
          }
        : null;

  if (!product) {
    notFound();
  }

  const display = formatProductName(product.name);
  const price = product.salePrice ?? product.price;
  const outOfStock = product.stock <= 0;

  // Produits de la même catégorie, avec photo, pour donner envie de continuer.
  const relatedRows = dbProduct
    ? await prisma.product.findMany({
        where: {
          categoryId: dbProduct.category.id,
          status: "ACTIVE",
          id: { not: dbProduct.id },
        },
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          slug: true,
          name: true,
          description: true,
          price: true,
          salePrice: true,
          images: true,
          stock: true,
          isNew: true,
          brandId: true,
          categoryId: true,
          createdAt: true,
        },
      })
    : [];
  const related = relatedRows.map((row) => ({
    id: row.slug,
    name: row.name,
    description: row.description,
    price: row.price / 100,
    salePrice: row.salePrice ? row.salePrice / 100 : null,
    brandId: row.brandId,
    categoryId: row.categoryId,
    images: toStringArray(row.images),
    stock: row.stock,
    status: "active" as const,
    isNew: row.isNew,
    tags: [] as string[],
    variants: [],
    stones: [],
  }));

  const crumbs = [
    { label: "Accueil", href: "/" },
    ...(product.parentCategory
      ? [
          {
            label: product.parentCategory.name,
            href: `/categorie/${product.parentCategory.slug}`,
          },
        ]
      : []),
    ...(product.categorySlug
      ? [
          {
            label: product.categoryName,
            href: `/categorie/${product.categorySlug}`,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-12">
      <nav aria-label="Fil d'Ariane" className="text-xs text-neutral-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          {crumbs.map((crumb) => (
            <li key={crumb.href} className="flex items-center gap-1.5">
              <Link href={crumb.href} className="transition hover:text-ink">
                {crumb.label}
              </Link>
              <span aria-hidden>›</span>
            </li>
          ))}
          <li className="text-ink">{display.title}</li>
        </ol>
      </nav>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <ProductGallery images={product.images} alt={display.title} />

        <div className="space-y-7 lg:pt-2">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blush-600">
              {display.type ?? product.brandName}
            </p>
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
                {display.title}
              </h1>
              <WishlistButton
                productId={product.id}
                size={22}
                className="mt-2 shrink-0"
              />
            </div>
            {display.type && (
              <p className="text-sm text-neutral-500">
                {display.type} · {product.brandName}
              </p>
            )}
          </div>

          <div className="flex items-baseline gap-3 border-y border-neutral-100 py-5">
            <span className="text-3xl font-semibold text-ink">{price} €</span>
            {product.salePrice ? (
              <span className="text-base text-neutral-400 line-through">
                {product.price} €
              </span>
            ) : null}
            <span
              className={`ml-auto inline-flex items-center gap-1.5 text-sm font-medium ${
                outOfStock
                  ? "text-neutral-400"
                  : product.stock <= 3
                    ? "text-amber-600"
                    : "text-emerald-600"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  outOfStock
                    ? "bg-neutral-300"
                    : product.stock <= 3
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                }`}
              />
              {outOfStock
                ? "Momentanément indisponible"
                : product.stock <= 3
                  ? `Plus que ${product.stock} en stock`
                  : "En stock"}
            </span>
          </div>

          {product.description.trim() && (
            <p className="text-base leading-8 text-neutral-700">
              {product.description}
            </p>
          )}

          {display.specs.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl bg-blush-50/60 p-5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-neutral-500">
                  Marque
                </dt>
                <dd className="font-medium text-ink">{product.brandName}</dd>
              </div>
              {display.specs.map((spec, index) => (
                <div key={spec}>
                  <dt className="text-xs uppercase tracking-wider text-neutral-500">
                    {index === 0 ? "Matière" : "Dimensions"}
                  </dt>
                  <dd className="font-medium text-ink">{spec}</dd>
                </div>
              ))}
            </dl>
          )}

          <AddToCartActions
            productId={product.id}
            name={product.name}
            price={Math.round(price * 100)}
            salePrice={
              product.salePrice ? Math.round(product.salePrice * 100) : null
            }
            image={product.images[0] ?? ""}
            stock={product.stock}
          />

          <ul className="space-y-3 border-t border-neutral-100 pt-6 text-sm text-neutral-600">
            <li className="flex items-center gap-3">
              <Truck size={18} className="shrink-0 text-blush-600" />
              Livraison à domicile en France en 2 à 4 jours ouvrés (Colissimo), offerte dès 100 €
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck size={18} className="shrink-0 text-blush-600" />
              Paiement par carte 100 % sécurisé
            </li>
            <li className="flex items-center gap-3">
              <Gift size={18} className="shrink-0 text-blush-600" />
              Sélectionné et préparé avec soin par Pauline
            </li>
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-serif text-3xl text-ink">Vous aimerez aussi</h2>
          <ProductGrid products={related} />
        </section>
      )}

      <ProductReviews productId={product.id} />
    </div>
  );
}
