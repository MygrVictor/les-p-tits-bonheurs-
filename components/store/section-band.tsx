const TONES = {
  /** Fond de page, pour la première section sous le carrousel. */
  plain: "",
  /** Rose poudré. */
  blush: "bg-blush-100",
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
