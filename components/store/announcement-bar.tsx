import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/shipping";

/** Bandeau d'information tout en haut du site. */
export function AnnouncementBar() {
  const freeFrom = Math.round(FREE_SHIPPING_THRESHOLD_CENTS / 100);

  return (
    <div className="bg-primary px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
      Livraison offerte dès {freeFrom} € d&apos;achats en France
    </div>
  );
}
