import { prisma } from "@/lib/prisma";
import { cachedCatalog } from "@/lib/catalog-cache";
import {
  storefrontMainMenu,
  type MainMenuItem,
  type MenuLink,
  type MenuSection,
} from "@/lib/menu";

/**
 * Menu du site construit depuis les catégories en base, donc depuis l'arbre
 * Hiboutik (la synchro crée les catégories). Plus rien à éditer à la main :
 * une nouvelle sous-catégorie Hiboutik apparaît au prochain passage de la synchro.
 *
 * Mise en page d'une famille (ex. Bijouterie) : une colonne par sous-catégorie
 * qui a elle-même des sous-catégories (Acier inoxydable, Plaqué Or…), et une
 * colonne « famille » regroupant les sous-catégories sans enfants.
 * Au-delà de 3 niveaux sous la famille, on s'arrête.
 */

type CategoryRow = { id: string; name: string; slug: string; parentId: string | null };
type Node = CategoryRow & { children: Node[] };

/** Familles préférées, dans cet ordre ; les autres suivent par ordre alphabétique. */
const ROOT_ORDER = [
  "bijouterie",
  "perlerie",
  "jeux-diy",
  "lifestyle",
  "decoration-maison",
  "papeterie",
];

/** Catégories techniques ou anciennes, jamais affichées dans le menu. */
const HIDDEN_SLUGS = new Set([
  "a-classer",
  "accessoires",
  "peintures",
  "perles",
  "bracelets",
  "colliers",
  "chevillieres",
  "ear-cuff",
  "boucles-d-oreilles",
  "studio-roof-x-zoe-miller",
  // Gérées comme des entrées fixes à la fin du menu.
  "couleurs",
  "coups-de-coeur",
]);

const byName = (a: Node, b: Node) =>
  a.name.localeCompare(b.name, "fr", { numeric: true, sensitivity: "base" });

const hrefOf = (node: CategoryRow) => `/categorie/${node.slug}`;

const toLink = (node: Node): MenuLink => ({
  label: node.name,
  href: hrefOf(node),
  ...(node.children.length > 0
    ? { children: node.children.map(toLink) }
    : {}),
});

const nameKey = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * Une ancienne catégorie du site (ex. « Chaussettes » posée directement sous
 * Lifestyle) peut exister aussi, plus précisément rangée, dans l'arbre Hiboutik
 * (Lifestyle > Autres familles > Chaussettes) : la version Hiboutik gagne.
 */
function withoutShadowedLeaves(root: Node): Node[] {
  const deeper = new Set<string>();
  const collect = (node: Node, depth: number) => {
    if (depth >= 2) deeper.add(nameKey(node.name));
    for (const child of node.children) collect(child, depth + 1);
  };
  collect(root, 0);
  return root.children.filter(
    (c) => c.children.length > 0 || !deeper.has(nameKey(c.name)),
  );
}

function buildSections(root: Node): MenuSection[] {
  const children = withoutShadowedLeaves(root);
  const leaves = children.filter((c) => c.children.length === 0);
  const branches = children.filter((c) => c.children.length > 0);
  const sections: MenuSection[] = [];

  if (leaves.length > 0) {
    sections.push({
      title: root.name,
      href: hrefOf(root),
      links: leaves.map(toLink),
    });
  }
  for (const branch of branches) {
    sections.push({
      title: branch.name,
      href: hrefOf(branch),
      // Les petits-enfants s'affichent sous leur parent ; pas plus loin.
      links: branch.children.map((child) => ({
        label: child.name,
        href: hrefOf(child),
        ...(child.children.length > 0
          ? {
              children: child.children.map((g) => ({
                label: g.name,
                href: hrefOf(g),
              })),
            }
          : {}),
      })),
    });
  }
  return sections;
}

export function buildMenuFromCategories(rows: CategoryRow[]): MainMenuItem[] {
  const nodes = new Map<string, Node>(rows.map((r) => [r.id, { ...r, children: [] }]));
  const roots: Node[] = [];
  for (const node of nodes.values()) {
    const parent = node.parentId ? nodes.get(node.parentId) : undefined;
    if (parent) parent.children.push(node);
    else roots.push(node);
  }
  for (const node of nodes.values()) node.children.sort(byName);

  const visibleRoots = roots
    .filter((r) => !HIDDEN_SLUGS.has(r.slug))
    .sort((a, b) => {
      const ia = ROOT_ORDER.indexOf(a.slug);
      const ib = ROOT_ORDER.indexOf(b.slug);
      if (ia !== -1 || ib !== -1) {
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      }
      return byName(a, b);
    });

  const items: MainMenuItem[] = [{ label: "Nouveautés", href: "/nouveautes" }];
  for (const root of visibleRoots) {
    const sections = buildSections(root);
    items.push({
      label: root.name,
      href: hrefOf(root),
      ...(sections.length > 0 ? { sections } : {}),
    });
  }
  items.push(
    { label: "Acheter par couleur", href: "/categorie/couleurs" },
    { label: "❤️ Les coups de cœur de Pauline", href: "/categorie/coups-de-coeur" },
  );
  return items;
}

/** Menu à jour (cache court, vidé à chaque synchro Hiboutik / édition de catégorie). */
export const getStorefrontMenu = cachedCatalog(
  "storefront-menu",
  async (): Promise<MainMenuItem[]> => {
    try {
      const rows = await prisma.category.findMany({
        select: { id: true, name: true, slug: true, parentId: true },
      });
      if (rows.length === 0) return storefrontMainMenu;
      return buildMenuFromCategories(rows);
    } catch (error) {
      console.error("[menu] lecture des catégories impossible:", error);
      return storefrontMainMenu;
    }
  },
);
