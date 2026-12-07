import { Truck, ShieldCheck, Gift, MapPin } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Livraison 3 à 5 jours", text: "En France, à domicile ou en point relais" },
  { icon: MapPin, title: "Boutique physique", text: "Retrouvez-nous aussi en magasin" },
  { icon: ShieldCheck, title: "Paiement sécurisé", text: "Règlement par carte 100 % sécurisé" },
  { icon: Gift, title: "Sélection soignée", text: "Des créations choisies avec passion" },
];

/** Bande de réassurance, sous le bandeau d'accueil. */
export function ReassuranceStrip() {
  return (
    <section
      aria-label="Nos engagements"
      className="grid grid-cols-2 gap-4 rounded-3xl border border-blush-100 bg-white/80 p-5 shadow-soft sm:p-6 lg:grid-cols-4"
    >
      {ITEMS.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush-50 text-blush-600">
            <Icon size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{title}</p>
            <p className="text-xs leading-5 text-neutral-500">{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
