import Link from "next/link";

const TONES = {
  /** Fond de page, pour la première section sous le carrousel. */
  plain: "",
  /** Rose poudré. */
  blush: "bg-[#f8c4bd]",
  /** Crème chaude. */
  cream: "bg-[#fbf0e3]",
  /** Rose plus soutenu. */
  rose: "bg-blush-200/80",
} as const;

export type SectionTone = keyof typeof TONES;

/**
 * Bande de couleur pleine largeur pour une section de l'accueil. Le contenu
 * reste aligné sur la même largeur que le reste du site.
 */
export function SectionBand({
  tone = "plain",
  children,
  ...rest
}: Readonly<
  {
    tone?: SectionTone;
    children: React.ReactNode;
  } & React.HTMLAttributes<HTMLElement>
>) {
  return (
    <section
      {...rest}
      className={`relative ml-[calc(50%-50vw)] w-screen ${TONES[tone]}`}
    >
      <div className="mx-auto max-w-[1440px] space-y-5 px-3 py-10 sm:px-6 lg:space-y-6 lg:px-8 lg:py-14 xl:px-10 2xl:px-12">
        {children}
      </div>
    </section>
  );
}

/** Titre de section centré, en capitales aérées. */
export function SectionTitle({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <h2 className="text-center font-serif text-2xl uppercase tracking-[0.12em] text-ink sm:text-3xl">
      {children}
    </h2>
  );
}

/** Bouton carré noir centré sous une section. */
export function SectionButton({
  href,
  children,
}: Readonly<{ href: string; children: React.ReactNode }>) {
  return (
    <div className="flex justify-center pt-2">
      <Link
        href={href}
        className="bg-ink px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary"
      >
        {children}
      </Link>
    </div>
  );
}
