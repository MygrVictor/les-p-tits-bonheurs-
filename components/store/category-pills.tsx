import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MainMenuItem } from "@/lib/menu";

/**
 * Barre de menu desktop. Au survol d'une famille, un panneau pleine largeur
 * s'ouvre avec ses sous-catégories (celles de Hiboutik), en colonnes.
 */
export function CategoryPills({ menu }: Readonly<{ menu: MainMenuItem[] }>) {
  return (
    <ul className="flex items-stretch justify-center gap-x-5 xl:gap-x-7 2xl:gap-x-9">
      {menu.map((item) => (
        <li key={item.label} className="group shrink-0">
          <Link
            href={item.href}
            className="relative inline-flex h-full items-center whitespace-nowrap py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] xl:text-[12px] xl:tracking-[0.14em] text-ink transition group-hover:text-primary group-focus-within:text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-focus-within:after:scale-x-100"
          >
            {item.label}
          </Link>

          {item.sections?.length ? (
            <div className="pointer-events-none invisible absolute inset-x-0 top-full z-[120] translate-y-1 opacity-0 transition-all duration-200 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="border-b border-t border-blush-300 bg-blush-100 shadow-[0_24px_40px_rgba(31,26,28,0.12)]">
                <div className="mx-auto max-w-[1440px] px-8 py-9 xl:px-10">
                  <div className="grid grid-cols-2 gap-x-12 gap-y-8 lg:grid-cols-4 xl:grid-cols-5">
                    {item.sections.map((section) => (
                      <div key={`${item.label}-${section.title}`}>
                        <Link
                          href={section.href ?? item.href}
                          className="mb-3 block border-b border-neutral-200 pb-2 font-serif text-lg uppercase tracking-[0.08em] text-ink transition hover:text-primary"
                        >
                          {section.title}
                        </Link>
                        <ul className="space-y-0.5">
                          {section.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className={`block py-1 text-sm transition hover:translate-x-1 hover:text-primary ${
                                  link.children?.length
                                    ? "font-semibold text-ink"
                                    : "text-neutral-600"
                                }`}
                              >
                                {link.label}
                              </Link>
                              {link.children?.length ? (
                                <ul className="mb-1.5 ml-2 border-l border-neutral-200 pl-3">
                                  {link.children.map((child) => (
                                    <li key={child.href}>
                                      <Link
                                        href={child.href}
                                        className="block py-0.5 text-sm text-neutral-600 transition hover:translate-x-1 hover:text-primary"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 bg-ink px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary"
                    >
                      Voir tout : {item.label}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
