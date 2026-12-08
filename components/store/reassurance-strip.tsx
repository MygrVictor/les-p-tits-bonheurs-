import { Truck, ShieldCheck, RotateCcw, MapPin } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/shipping";

const freeFrom = Math.round(FREE_SHIPPING_THRESHOLD_CENTS / 100);

const ITEMS = [
  {
    icon: Truck,
    title: `Livraison offerte dès ${freeFrom} €`,
    text: "Colissimo à domicile, 2 à 4 jours",
  },
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé",
    text: "Carte bancaire via Stripe",
  },
  {
    icon: RotateCcw,
    title: "Retours sous 14 jours",
    text: "Droit de rétractation",
  },
  {
    icon: MapPin,
    title: "Aussi en boutique",
    text: "Venez voir les produits en vrai",
  },
];

/** Bande de réassurance, juste sous le bandeau d'accueil. */
export function ReassuranceStrip() {
  return (
    <section
      aria-label="Nos engagements"
      className="grid grid-cols-2 gap-x-4 gap-y-5 border-y border-neutral-200/70 py-5 lg:grid-cols-4"
    >
      {ITEMS.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-3">
          <Icon size={22} className="mt-0.5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{title}</p>
            <p className="text-xs leading-5 text-neutral-500">{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
