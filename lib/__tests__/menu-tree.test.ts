import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));
vi.mock("next/cache", () => ({
  unstable_cache: (fn: unknown) => fn,
  revalidateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));

import { buildMenuFromCategories } from "../menu-tree";

const rows = [
  { id: "bij", name: "Bijouterie", slug: "bijouterie", parentId: null },
  { id: "acier", name: "Acier inoxydable", slug: "bijouterie-acier-inoxydable", parentId: "bij" },
  { id: "plaque", name: "Plaqué Or", slug: "bijouterie-plaque-or", parentId: "bij" },
  { id: "dore", name: "Doré", slug: "bijouterie-acier-inoxydable-dore", parentId: "acier" },
  { id: "arg", name: "Argenté", slug: "bijouterie-acier-inoxydable-argente", parentId: "acier" },
  { id: "dore-br", name: "Bracelets", slug: "bijouterie-acier-inoxydable-dore-bracelets", parentId: "dore" },
  { id: "pap", name: "Papeterie", slug: "papeterie", parentId: null },
  { id: "cahiers", name: "Cahiers de jeux", slug: "papeterie-cahiers-de-jeux", parentId: "pap" },
  { id: "p1000", name: "1000 pièces", slug: "p1000", parentId: "puz" },
  { id: "p100", name: "100 pièces", slug: "p100", parentId: "puz" },
  { id: "puz", name: "Puzzles", slug: "jeux-diy-puzzles", parentId: "jeux" },
  { id: "jeux", name: "Jeux & DIY", slug: "jeux-diy", parentId: null },
  { id: "jj", name: "Jeux", slug: "jeux-diy-jeux", parentId: "jeux" },
  { id: "ac", name: "À classer", slug: "a-classer", parentId: null },
  { id: "life", name: "Lifestyle", slug: "lifestyle", parentId: null },
  { id: "chauss-old", name: "Chaussettes", slug: "lifestyle-chaussettes", parentId: "life" },
  { id: "pins", name: "Pin's", slug: "lifestyle-pins", parentId: "life" },
  { id: "autres", name: "Autres familles", slug: "lifestyle-autres-familles", parentId: "life" },
  { id: "chauss-new", name: "Chaussettes", slug: "lifestyle-autres-familles-chaussettes", parentId: "autres" },
];

describe("buildMenuFromCategories", () => {
  const menu = buildMenuFromCategories(rows);
  const find = (label: string) => menu.find((m) => m.label === label);

  it("ordonne les familles et masque les catégories techniques", () => {
    expect(menu.map((m) => m.label)).toEqual([
      "Nouveautés",
      "Bijouterie",
      "Jeux & DIY",
      "Lifestyle",
      "Papeterie",
      "Acheter par couleur",
      "❤️ Les coups de cœur de Pauline",
    ]);
  });

  it("affiche les sous-catégories de Papeterie au survol", () => {
    const sections = find("Papeterie")?.sections ?? [];
    expect(sections).toHaveLength(1);
    expect(sections[0].links.map((l) => l.label)).toEqual(["Cahiers de jeux"]);
  });

  it("une colonne par sous-catégorie ayant des enfants, avec les types sous leur parent", () => {
    const sections = find("Bijouterie")?.sections ?? [];
    // « Plaqué Or » n'a pas d'enfants ici : il rejoint la colonne de la famille.
    expect(sections.map((s) => s.title)).toEqual(["Bijouterie", "Acier inoxydable"]);
    expect(sections[0].links.map((l) => l.label)).toEqual(["Plaqué Or"]);
    const acier = sections[1];
    expect(acier.links.map((l) => l.label)).toEqual(["Argenté", "Doré"]);
    expect(acier.links[1].children?.map((c) => c.label)).toEqual(["Bracelets"]);
  });

  it("sépare les sous-catégories simples (Jeux) des colonnes (Puzzles) et trie les nombres", () => {
    const sections = find("Jeux & DIY")?.sections ?? [];
    expect(sections.map((s) => s.title)).toEqual(["Jeux & DIY", "Puzzles"]);
    expect(sections[1].links.map((l) => l.label)).toEqual(["100 pièces", "1000 pièces"]);
  });

  it("la sous-catégorie Hiboutik la plus précise remplace l'ancienne en doublon", () => {
    const sections = find("Lifestyle")?.sections ?? [];
    const labels = sections.flatMap((s) => s.links.map((l) => l.label));
    expect(labels.filter((l) => l === "Chaussettes")).toHaveLength(1);
    expect(sections.find((s) => s.title === "Autres familles")?.links[0].href).toBe(
      "/categorie/lifestyle-autres-familles-chaussettes",
    );
    expect(labels).toContain("Pin's");
  });
});
