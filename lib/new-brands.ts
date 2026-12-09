export type NewBrand = {
  /** Identifiant unique et stable (utilisé comme clé React). */
  id: string;
  /** Nom de la marque. */
  name: string;
  /** Petite accroche en majuscules sous le nom (ex. type de produit). */
  tagline?: string;
  /** Une ou deux phrases pour donner envie (univers, matière, ton…). */
  description?: string;
  /** Logo de la marque (affiché sur une pastille blanche). */
  logo?: string;
  /** Zoom sur le logo quand le fichier a beaucoup de marges blanches. */
  logoScale?: number;
  /**
   * Photos de la marque. La 1re est la grande photo, les 2 suivantes
   * s'affichent à côté. Chemins dans /public ou URLs complètes.
   */
  images: string[];
  /**
   * Cadrage de chaque photo (propriété CSS object-position), dans le même
   * ordre que "images". Ex. "70% 30%" pour garder un visage à droite.
   */
  imagePositions?: string[];
  /** Grande photo large du bandeau d'accueil (plein écran, format paysage). */
  banner?: string;
  /** Cadrage du bandeau (object-position), ex. "50% 40%". */
  bannerPosition?: string;
  /** Photo du bloc éditorial (à côté du texte). */
  storyImage?: string;
  /** Couleur franche du panneau texte du bloc éditorial. */
  panel?: string;
  /** Couleur de fond du panneau texte (CSS). */
  accent?: string;
  /** Lien au clic — en général la catégorie associée à la marque. */
  href: string;
};

/**
 * Marques mises en avant en haut de la page d'accueil (« Nos marques »).
 * Chaque marque = un panneau avec son logo, un texte, un bouton et une
 * mosaïque de photos. Le bandeau défile tout seul d'une marque à l'autre.
 *
 * ⚠️ À MODIFIER QUAND UNE MARQUE ARRIVE : pas besoin de toucher au reste
 * du code.
 *
 * Pour ajouter une marque :
 *   1. Dépose son logo et 3 photos dans /public
 *   2. Ajoute une entrée ci-dessous (copie-en une existante)
 *   3. "href" doit pointer vers la catégorie où trouver ses produits
 *      (voir lib/menu.ts pour les URLs de catégories)
 */
export const newBrands: NewBrand[] = [
  {
    id: "charly-therapy",
    name: "Charly Therapy",
    tagline: "Lunettes de soleil",
    description:
      "Des montures colorées au style rétro, polarisées et pensées pour tous les jours de soleil. Une marque française qui fait sourire derrière les verres.",
    logo: "/charly-thérapy3.jpg",
    logoScale: 1.3,
    images: [
      "/charly-therapy2.jpg",
      "/charly-therapy.jpg",
      "/charly-thérapy4.jpg",
    ],
    imagePositions: ["50% 40%", "50% 30%", "50% 40%"],
    banner: "/charly-therapy2.jpg",
    bannerPosition: "50% 45%",
    storyImage: "/charly-thérapy4.jpg",
    panel: "#3f6f8f",
    accent: "#fde9e4",
    href: "/categorie/lifestyle",
  },
  {
    id: "zag-bijoux",
    name: "Zag Bijoux",
    tagline: "Bijoux en acier doré",
    description:
      "Chaînes fines, pierres naturelles et perles : des bijoux délicats à superposer, en acier doré qui ne craint ni l'eau ni le quotidien.",
    logo: "/zag-bijoux.jpg",
    logoScale: 1.8,
    images: ["/zag-bijoux2.jpg", "/zag-bijoux3.jpg", "/zag-bijoux4.jpg"],
    imagePositions: ["68% 40%", "60% 30%", "50% 50%"],
    banner: "/zag-bijoux3.jpg",
    bannerPosition: "70% 30%",
    storyImage: "/zag-bijoux4.jpg",
    panel: "#b0644f",
    accent: "#f7eddb",
    href: "/categorie/bijouterie",
  },
];
