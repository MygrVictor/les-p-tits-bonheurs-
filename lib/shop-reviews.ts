export type ShopReview = {
  /** Prénom (et initiale du nom) tel qu'il apparaît sur l'avis. */
  author: string;
  /** Note de 1 à 5. */
  rating: number;
  /** Texte de l'avis, recopié tel quel. */
  text: string;
  /** Où l'avis a été laissé (affiché sous le texte). Ex. "Google". */
  source?: string;
  /** Mois de l'avis, ex. "novembre 2026" (facultatif). */
  date?: string;
};

/**
 * Avis de clientes sur la boutique, affichés sur la page d'accueil.
 *
 * ⚠️ N'y mettre que de VRAIS avis, recopiés tels quels (Google, Instagram,
 * messages reçus avec l'accord de la cliente). Tant que la liste est vide,
 * le bloc « Avis clients » n'apparaît pas sur le site.
 *
 * Pour ajouter un avis, copie un bloc ci-dessous :
 *   { author: "Camille D.", rating: 5, text: "…", source: "Google" },
 */
export const shopReviews: ShopReview[] = [];
