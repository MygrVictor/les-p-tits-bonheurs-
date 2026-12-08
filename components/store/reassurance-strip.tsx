import { Truck, ShieldCheck, RotateCcw, MapPin } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/shipping";

const freeFrom = Math.round(FREE_SHIPPING_THRESHOLD_CENTS / 100);

const ITEMS = [
  {
    icon: Truck,
    title: `Livraison offerte dès ${freeFrom} €`,
    text: `Colissimo à domicile en 2 à 4 jours ouvrés, sans frais dès ${freeFrom} € d'achats en France. En dessous, 5,90 €. Chronopost Express en 1 à 2 jours pour 11,90 €.`,
  },
  {
    icon: ShieldCheck,
    title: "Paiement 100 % sécurisé",
    text: "Vous réglez par carte bancaire sur la page sécurisée de Stripe. Nous ne voyons ni ne stockons jamais vos numéros de carte.",
  },
  {
    icon: RotateCcw,
    title: "Retours sous 14 jours",
    text: "Un article ne vous convient pas ? Vous avez 14 jours après réception pour nous le renvoyer, conformément à votre droit de rétractation.",
  },
  {
    icon: MapPin,
    title: "Une vraie boutique",
    text: "Les P'tits Bonheurs est aussi une boutique physique. Venez voir et toucher les produits, nous vous conseillons sur place.",
  },
];

/**
 * Bande de réassurance pleine largeur, juste avant le pied de page.
 * La marge négative annule le bas du <main> et le mt-20 du footer pour
 * que la bande touche le pied de page.
 */
export function ReassuranceStrip() {
  return (
    <section
      aria-label="Nos engagements"
      className="relative ml-[calc(50%-50vw)] mt-12 w-screen lg:mt-16 border-y border-blush-200/70 bg-blush-50 -mb-44 lg:-mb-36"
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-10 lg:px-12 lg:py-16 xl:px-14">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-sm">
              <Icon size={24} />
            </span>
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="text-sm leading-6 text-neutral-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
