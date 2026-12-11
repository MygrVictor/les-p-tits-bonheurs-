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
      {menu.map((item, index) => (
        <li key={item.label} className="group relative shrink-0">
          <Link
            href={item.href}
            className="relative inline-flex h-full items-center whitespace-nowrap py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] xl:text-[12px] xl:tracking-[0.14em] text-ink transition group-hover:text-primary group-focus-within:text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-focus-within:after:scale-x-100"
          >
            {item.label}
          </Link>

          {item.sections?.length ? (
            <div className={`pointer-events-none invisible absolute top-full z-[120] w-max max-w-[min(92vw,56rem)] ${index >= menu.length - 3 ? "right-0" : "left-0"} translate-y-1 opacity-0 transition-all duration-150 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}>
              <div className="rounded-2xl border border-blush-200 bg-blush-100 p-7 shadow-xl">
                <div className="flex flex-wrap items-start gap-x-14 gap-y-8">
                  {item.sections.map((section) => (
                    <div
                      key={`${item.label}-${section.title}`}
                      className="min-w-[11rem]"
                    >
                      <Link
                        href={section.href ?? item.href}
                        className="mb-3 block border-b border-blush-200 pb-2 font-serif text-lg text-blush-700 transition hover:text-primary"
                      >
                        {section.title}
                      </Link>
                      <ul className="space-y-0.5">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className={`block rounded-lg px-2 py-1.5 text-sm transition hover:bg-white hover:text-primary ${
                                link.children?.length
                                  ? "font-semibold text-neutral-800"
                                  : "text-neutral-700"
                              }`}
                            >
                              {link.label}
                            </Link>
                            {link.children?.length ? (
                              <ul className="mb-1.5 ml-2 border-l border-blush-200 pl-2">
                                {link.children.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      className="block rounded-lg px-2 py-1 text-sm text-neutral-700 transition hover:bg-white hover:text-primary"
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
                <div className="mt-6 border-t border-blush-200 pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2.5"
                  >
                    Voir tout : {item.label}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
