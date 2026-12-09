import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/store/product-card";
import { CategoryFilters } from "@/components/store/category-filters";
import type { Product } from "@/lib/catalog";
import { cachedCatalog } from "@/lib/catalog-cache";

// Rendu à la demande (filtres dans l'URL) ; requêtes mises en cache.

export const metadata: Metadata = {
  title: "Nouveautés — Les P'tits Bonheurs",
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200&q=80";

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string");
}

function toParamArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.flatMap((v) => v.split(",")).map((v) => v.trim());
  }
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

const getNewArrivals = cachedCatalog(
  "nouveautes",
  async (
    selectedBrands: string[],
    selectedMinPriceRaw: number | null,
    selectedMaxPriceRaw: number | null,
  ) => {
    const productBaseWhere = {
      status: "ACTIVE" as const,
      price: { gt: 0 },
      isNew: true,
      ...(selectedBrands.length > 0 ? { brandId: { in: selectedBrands } } : {}),
    };

    const priceStats = await prisma.product.aggregate({
      where: productBaseWhere,
      _min: { price: true },
      _max: { price: true },
    });

    const availableMinPrice =
      typeof priceStats._min.price === "number"
        ? Math.floor(priceStats._min.price / 100)
        : null;
    const availableMaxPrice =
      typeof priceStats._max.price === "number"
        ? Math.ceil(priceStats._max.price / 100)
        : null;

    const clampedMinPrice =
      selectedMinPriceRaw !== null && availableMinPrice !== null
        ? Math.max(availableMinPrice, selectedMinPriceRaw)
        : selectedMinPriceRaw;
    const clampedMaxPrice =
      selectedMaxPriceRaw !== null && availableMaxPrice !== null
        ? Math.min(availableMaxPrice, selectedMaxPriceRaw)
        : selectedMaxPriceRaw;

    const selectedMinPrice =
      clampedMinPrice !== null && clampedMaxPrice !== null
        ? Math.min(clampedMinPrice, clampedMaxPrice)
        : clampedMinPrice;
    const selectedMaxPrice =
      clampedMinPrice !== null && clampedMaxPrice !== null
        ? Math.max(clampedMinPrice, clampedMaxPrice)
        : clampedMaxPrice;

    const productWhere = {
      ...productBaseWhere,
      ...(selectedMinPrice !== null || selectedMaxPrice !== null
        ? {
            price: {
              ...(selectedMinPrice !== null
                ? { gte: selectedMinPrice * 100 }
                : {}),
              ...(selectedMaxPrice !== null
                ? { lte: selectedMaxPrice * 100 }
                : {}),
            },
          }
        : {}),
    };

    const [dbProducts, rawBrands] = await Promise.all([
      prisma.product.findMany({
        where: productWhere,
        include: { variants: true },
        orderBy: { createdAt: "desc" },
        take: 40,
      }),
      prisma.brand.findMany({
        where: {
          products: {
            some: productBaseWhere,
          },
        },
        orderBy: { name: "asc" },
        select: { id: true, name: true },
      }),
    ]);

    const products: Product[] = dbProducts.map((product) => {
      const images = toStringArray(product.images);
      return {
        id: product.slug,
        name: product.name,
        description: product.description,
        price: product.price / 100,
        salePrice: product.salePrice ? product.salePrice / 100 : null,
        brandId: product.brandId,
        categoryId: product.categoryId,
        images: images.length > 0 ? images : [FALLBACK_IMAGE],
        stock: product.stock,
        status: "new" as const,
        isNew: true,
        tags: toStringArray(product.tags),
        featured: false,
        variants: product.variants.map((variant) => ({
          id: variant.id,
          productId: variant.productId,
          name: variant.name,
          value: variant.value,
          stock: variant.stock,
          price: variant.price ? variant.price / 100 : null,
        })),
        stones: [],
      };
    });

    return {
      products,
      brandOptions: rawBrands,
      availableMinPrice,
      availableMaxPrice,
      selectedMinPrice,
      selectedMaxPrice,
    };
  },
);

export default async function NouveautesPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const resolvedSearch = searchParams ?? {};
  const selectedBrands = toParamArray(resolvedSearch.brand);

  const parsedPriceMin =
    typeof resolvedSearch.prixMin === "string"
      ? Number.parseInt(resolvedSearch.prixMin, 10)
      : Number.NaN;
  const parsedPriceMax =
    typeof resolvedSearch.prixMax === "string"
      ? Number.parseInt(resolvedSearch.prixMax, 10)
      : Number.NaN;

  const {
    products,
    brandOptions,
    availableMinPrice,
    availableMaxPrice,
    selectedMinPrice,
    selectedMaxPrice,
  } = await getNewArrivals(
    selectedBrands,
    Number.isFinite(parsedPriceMin) && parsedPriceMin >= 0
      ? parsedPriceMin
      : null,
    Number.isFinite(parsedPriceMax) && parsedPriceMax >= 0
      ? parsedPriceMax
      : null,
  );

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-blush-600">
          ✦ Dernières arrivées
        </p>
        <h1 className="font-serif text-4xl text-ink">Nouveautés</h1>
        <p className="text-sm text-neutral-500">
          {products.length} nouveau{products.length > 1 ? "x" : ""} produit
          {products.length > 1 ? "s" : ""} — les articles restent ici tant que
          la case &laquo; Nouveauté &raquo; est cochée dans l&apos;admin.
        </p>
      </header>

      {products.length === 0 ? (
        <div className="bg-white p-10 text-center border border-neutral-200">
          <p className="text-sm text-neutral-500">
            Aucune nouveauté pour le moment — revenez bientôt !
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <CategoryFilters
              categoryHref="/nouveautes"
              filterGroups={[]}
              selectedBrands={selectedBrands}
              selectedMinPrice={selectedMinPrice}
              selectedMaxPrice={selectedMaxPrice}
              availableMinPrice={availableMinPrice}
              availableMaxPrice={availableMaxPrice}
              brandOptions={brandOptions}
            />
          </aside>

          <div className="lg:col-span-3 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4 sm:gap-x-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
