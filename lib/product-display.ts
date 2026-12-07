/**
 * Mise en forme DES NOMS À L'AFFICHAGE uniquement. Le nom en base reste celui de
 * Hiboutik (source de vérité) ; ici on le présente comme dans une vraie boutique.
 *
 * Convention de nommage de la caisse : TYPE–Nom–MATIÈRE–détail(s)
 *   « COLLIER–Cantor–ACIER DORE–38+5cm »        → Cantor · Collier · Acier doré · 38+5 cm
 *   « UNIT–EARCUFF Cersei–ACIER DORE–5X40mm »   → Cersei · Ear cuff · Acier doré · 5×40 mm
 * Un nom qui ne suit pas cette convention est affiché tel quel (nettoyé).
 */
export type ProductDisplay = {
  /** Titre court (le « nom » du bijou). */
  title: string;
  /** Type de produit (Collier, Ear cuff…), ou null. */
  type: string | null;
  /** Caractéristiques (matière, dimensions…). */
  specs: string[];
};

const SEPARATOR = /[–—]/;

const TYPE_LABELS: Record<string, string> = {
  earcuff: "Ear cuff",
  "ear cuff": "Ear cuff",
  boucle: "Boucle d'oreille",
  "boucle d'oreille": "Boucle d'oreille",
  boucles: "Boucles d'oreilles",
  "boucles d'oreilles": "Boucles d'oreilles",
  collier: "Collier",
  bracelet: "Bracelet",
  bague: "Bague",
  chevillere: "Chevillère",
  chevillière: "Chevillère",
};

const ACCENTS: [RegExp, string][] = [
  [/\bdore(e?s?)\b/gi, "doré$1"],
  [/\bargente(e?s?)\b/gi, "argenté$1"],
  [/\bplaque\b/gi, "plaqué"],
  [/\breglable\b/gi, "réglable"],
  [/\btours\b/gi, "tours"],
];

function sentenceCase(text: string): string {
  const lower = text.trim().toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function prettify(text: string): string {
  let out = text.trim().replace(/\\+'/g, "'");
  const isShouting = out === out.toUpperCase() && /[A-Z]/.test(out);
  if (isShouting) out = out.toLowerCase();
  for (const [pattern, replacement] of ACCENTS) out = out.replace(pattern, replacement);
  // 5X40mm → 5×40 mm ; 38+5cm → 38+5 cm
  out = out
    .replace(/(\d)\s*x\s*(\d)/gi, "$1×$2")
    .replace(/(\d)\s*(mm|cm)\b/gi, "$1 $2");
  return out.charAt(0).toUpperCase() + out.slice(1);
}

function cleanRaw(name: string): string {
  return name.replace(/\\+'/g, "'").replace(/\s{2,}/g, " ").trim();
}

function typeLabel(raw: string): string {
  const key = raw.trim().toLowerCase().replace(/\\+'/g, "'");
  return TYPE_LABELS[key] ?? sentenceCase(key);
}

export function formatProductName(rawName: string): ProductDisplay {
  const name = cleanRaw(rawName);
  const segments = name
    .split(SEPARATOR)
    .map((s) => s.trim())
    .filter(Boolean)
    // Préfixes techniques de la caisse : « UNIT », « 2X1PCS ».
    .filter((s) => !/^unit$/i.test(s) && !/^\d+\s*x\s*\d+\s*pcs?$/i.test(s));

  if (segments.length < 2) {
    return { title: name, type: null, specs: [] };
  }

  const [first, ...rest] = segments;
  const tokens = first.split(/\s+/);
  const isCaps = (t: string) => t.length >= 2 && t === t.toUpperCase() && /[A-Z]/.test(t);
  let leading = 0;
  while (leading < tokens.length && isCaps(tokens[leading])) leading++;

  // « EARCUFF Cersei » : type + nom dans le même segment.
  if (leading > 0 && leading < tokens.length) {
    return {
      title: tokens.slice(leading).join(" "),
      type: typeLabel(tokens.slice(0, leading).join(" ")),
      specs: rest.map(prettify),
    };
  }

  // « COLLIER–Cantor–… » : le type seul, puis le nom.
  const [title, ...specs] = rest;
  return {
    title: prettify(title).replace(/^(.)/, (c) => c.toUpperCase()),
    type: typeLabel(first),
    specs: specs.map(prettify),
  };
}
