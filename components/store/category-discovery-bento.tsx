import { prisma } from "@/lib/prisma";
import { SectionBand } from "@/components/store/section-band";
import { CategoryBentoTile } from "./category-bento-tile";

/**
 * Bento « Acheter par catégorie » — 6 tuiles de tailles variées, une par grande famille du menu
 * (Bijouterie, Perlerie, Jeux & DIY, Lifestyle, Décoration & Maison,
 * Papeterie), chacune illustrée par une vraie photo produit de la
 * catégorie visée (pas un simple aplat de couleur) et pointant vers une
 * sous-catégorie/un type précis plutôt que la famille entière.
 *
 * L'illustration de chaque tuile est choisie automatiquement en base :
 * on cherche d'abord un produit dont le nom contient `nameKeyword` (ex.
 * "bracelet"), sinon on prend le premier produit actif de la catégorie,
 * sinon on retombe sur `fallbackImage` (utile tant qu'une famille n'a pas
 * encore de stock, ex. Perlerie).
 *
 * Pour changer une destination (ex. remplacer "Bracelets" par "Colliers"),
 * il suffit d'éditer l'entrée correspondante dans HIGHLIGHTS.
 */
type Highlight = {
  key: string;
  /** Nom de la grande famille (affiché en petit, au-dessus du titre). */
  family: string;
  /** Nom de la catégorie/du type précis mis en avant (titre de la tuile). */
  title: string;
  href: string;
  /** Slug de la catégorie dont (avec toutes ses sous-catégories) viennent les photos. */
  categorySlug: string;
  /**
   * Si renseigné, seules les sous-catégories dont le slug finit par ce texte
   * sont utilisées (ex. "-bracelets" : les bracelets de Doré, de Plaqué Or…).
   */
  slugSuffix?: string;
  /**
   * Photos de secours, UNIQUEMENT si elles montrent bien cette catégorie.
   * Vide = pas de photo plutôt qu'une photo sans rapport.
   */
  fallbackImages: string[];
  /** Couleur de la tuile quand elle n'a pas de photo. */
  color: string;
  /** Place dans la grille (voir le commentaire de la grille plus bas). */
  className: string;
  large?: boolean;
};

const HIGHLIGHTS: Highlight[] = [
  {
    key: "bijouterie",
    family: "Bijouterie",
    title: "Bracelets",
    href: "/categorie/bijouterie-acier-inoxydable-dore-bracelets",
    categorySlug: "bijouterie",
    slugSuffix: "-bracelets",
    fallbackImages: ["/zag-bijoux.jpg", "/images-1.jpg"],
    color: "#f7e3d6",
    className: "col-span-2 row-span-2",
    large: true,
  },
  {
    key: "perlerie",
    family: "Perlerie",
    title: "Perles",
    href: "/categorie/perlerie-perles",
    categorySlug: "perlerie-perles",
    fallbackImages: ["/perlerie.jpg"],
    color: "#fbdde4",
    className: "",
  },
  {
    key: "jeux-diy",
    family: "Jeux & DIY",
    title: "Puzzles",
    href: "/categorie/jeux-diy-puzzles",
    categorySlug: "jeux-diy-puzzles",
    fallbackImages: [],
    color: "#e4ecf8",
    className: "",
  },
  {
    key: "lifestyle",
    family: "Lifestyle",
    title: "Maroquinerie",
    href: "/categorie/lifestyle-maroquinerie",
    categorySlug: "lifestyle-maroquinerie",
    fallbackImages: [],
    color: "#e5efdf",
    className: "col-span-2",
  },
  {
    key: "decoration-maison",
    family: "Décoration & Maison",
    title: "Décoration murale",
    href: "/categorie/decoration-maison-murale",
    categorySlug: "decoration-maison-murale",
    fallbackImages: [],
    color: "#ece5f4",
    className: "lg:col-span-2",
  },
  {
    key: "papeterie",
    family: "Papeterie",
    title: "Papeterie",
    href: "/categorie/papeterie",
    categorySlug: "papeterie",
    fallbackImages: [],
    color: "#fbefd2",
    className: "lg:col-span-2",
  },
];

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string");
}

export async function CategoryDiscoveryBento() {
  const categories = await prisma.category.findMany({
    select: { id: true, slug: true, parentId: true },
  });

  /** La catégorie et TOUS ses descendants (jusqu'au dernier niveau Hiboutik). */
  const subtreeIds = (rootId: string): string[] => {
    const ids = [rootId];
    for (let i = 0; i < ids.length; i++) {
      for (const c of categories) {
        if (c.parentId === ids[i] && !ids.includes(c.id)) ids.push(c.id);
      }
    }
    return ids;
  };

  const categoryIdsBySlug = new Map<string, string[]>();
  for (const highlight of HIGHLIGHTS) {
    const root = categories.find((c) => c.slug === highlight.categorySlug);
    if (!root) {
      categoryIdsBySlug.set(highlight.categorySlug, []);
      continue;
    }
    const ids = subtreeIds(root.id);
    const suffix = highlight.slugSuffix;
    const scoped = suffix
      ? categories
          .filter((c) => ids.includes(c.id) && c.slug.endsWith(suffix))
          .flatMap((c) => subtreeIds(c.id))
      : ids;
    categoryIdsBySlug.set(highlight.categorySlug, scoped);
  }

  const allCategoryIds = Array.from(
    new Set(Array.from(categoryIdsBySlug.values()).flat()),
  );

  const MAX_IMAGES_PER_TILE = 6;

  const products =
    allCategoryIds.length > 0
      ? await prisma.product.findMany({
          where: {
            status: "ACTIVE",
            price: { gt: 0 },
            categoryId: { in: allCategoryIds },
          },
          select: { name: true, categoryId: true, images: true },
          orderBy: { createdAt: "desc" },
        })
      : [];

  const tiles = HIGHLIGHTS.map((highlight) => {
    const categoryIds = categoryIdsBySlug.get(highlight.categorySlug) ?? [];
    const candidates = products.filter((p) =>
      categoryIds.includes(p.categoryId),
    );

    const ordered = candidates;

    // Collecter jusqu'à MAX_IMAGES_PER_TILE images uniques
    const images: string[] = [];
    for (const product of ordered) {
      for (const img of toStringArray(product.images)) {
        if (!images.includes(img)) images.push(img);
        if (images.length >= MAX_IMAGES_PER_TILE) break;
      }
      if (images.length >= MAX_IMAGES_PER_TILE) break;
    }

    for (const fallbackImage of highlight.fallbackImages) {
      if (!images.includes(fallbackImage)) images.push(fallbackImage);
      if (images.length >= MAX_IMAGES_PER_TILE) break;
    }

    return { ...highlight, images };
  });

  return (
    <SectionBand>
      <h2 className="font-serif text-3xl text-ink sm:text-4xl">
        Acheter par catégorie
      </h2>

      {/*
        Vrai bento : tailles variées. Mobile = 2 colonnes, ordinateur = 4.
        Bijouterie occupe 2×2, Perlerie et Jeux 1×1, Lifestyle 2×1, puis
        Décoration et Papeterie 2×1 chacune (ordinateur) : 4 × 3 cases.
      */}
      <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:auto-rows-[250px] lg:grid-cols-4">
        {tiles.map((tile) => (
          <CategoryBentoTile
            key={tile.key}
            href={tile.href}
            family={tile.family}
            title={tile.title}
            images={tile.images}
            color={tile.color}
            className={tile.className}
            large={tile.large}
          />
        ))}
      </div>
    </SectionBand>
  );
}
