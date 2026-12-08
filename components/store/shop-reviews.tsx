import { shopReviews } from "@/lib/shop-reviews";
import { SectionBand } from "@/components/store/section-band";

function Stars({ value }: Readonly<{ value: number }>) {
  return (
    <span
      className="inline-flex text-amber-400"
      role="img"
      aria-label={`Note : ${value} sur 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          aria-hidden
          className={star <= Math.round(value) ? "" : "text-neutral-300"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

/** Avis de clientes sur la boutique. Masqué tant qu'il n'y a aucun avis. */
export function ShopReviews() {
  const reviews = shopReviews.filter(
    (review) => review.rating >= 1 && review.rating <= 5 && review.text.trim(),
  );
  if (reviews.length === 0) return null;

  const average =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const shown = reviews.slice(0, 3);

  return (
    <SectionBand tone="plain">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">
          Ce que disent nos clientes
        </h2>
        <p className="flex items-center gap-2 text-sm text-neutral-600">
          <Stars value={average} />
          <span className="font-semibold text-ink">
            {average.toFixed(1).replace(".", ",")} / 5
          </span>
          <span>
            ({reviews.length} avis)
          </span>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {shown.map((review, index) => (
          <figure
            key={`${review.author}-${index}`}
            className="flex flex-col gap-3 rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-sm"
          >
            <Stars value={review.rating} />
            <blockquote className="flex-1 text-sm leading-relaxed text-ink/80">
              {review.text}
            </blockquote>
            <figcaption className="text-xs text-neutral-500">
              <span className="font-semibold text-ink">{review.author}</span>
              {review.source ? ` — avis ${review.source}` : ""}
              {review.date ? `, ${review.date}` : ""}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionBand>
  );
}
