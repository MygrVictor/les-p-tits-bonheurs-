"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Menu,
  ShoppingBag,
  UserRound,
  X,
  Search,
  ChevronDown,
} from "lucide-react";
import { useCartStore, selectCartCount } from "@/lib/cart-store";
import { CartDrawer } from "@/components/store/cart-drawer";
import { CategoryPills } from "@/components/store/category-pills";
import { AccountDrawer } from "@/components/store/account-drawer";
import type { MainMenuItem } from "@/lib/menu";

export function StoreHeader({ menu }: Readonly<{ menu: MainMenuItem[] }>) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const count = useCartStore(selectCartCount);
  const { data: session } = useSession();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (value.trim().length >= 2) {
        router.push(`/recherche?q=${encodeURIComponent(value.trim())}`);
      }
    }, 350);
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:py-5 xl:px-10">
          {/* Gauche : menu (mobile) / recherche (ordinateur) */}
          <div className="flex items-center">
            <button
              className="-ml-2 p-2 text-ink transition hover:text-primary lg:hidden"
              aria-label="Ouvrir le menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden lg:block lg:w-64 xl:w-72">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-ink"
                />
                <input
                  aria-label="Rechercher"
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Rechercher"
                  className="w-full border-b border-neutral-300 bg-transparent py-1.5 pl-7 pr-2 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-ink"
                />
              </div>
            </div>
          </div>

          {/* Centre : logo */}
          <Link
            href="/"
            className="text-center font-brand text-xl font-bold italic leading-none text-ink transition hover:text-primary sm:text-2xl lg:text-4xl"
          >
            Les P&apos;tits Bonheurs
          </Link>

          {/* Droite : compte + panier */}
          <div className="flex items-center justify-end gap-1 sm:gap-3">
            {session?.user ? (
              <>
                <button
                  onClick={() => {
                    if (isAdmin) {
                      router.push("/admin");
                      return;
                    }
                    setAccountOpen(true);
                  }}
                  className="p-2 text-ink transition hover:text-primary sm:hidden"
                  aria-label={isAdmin ? "Tableau de bord admin" : "Mon compte"}
                >
                  <UserRound size={22} />
                </button>
                <button
                  onClick={() => {
                    if (isAdmin) {
                      router.push("/admin");
                      return;
                    }
                    setAccountOpen(true);
                  }}
                  className="hidden max-w-[11rem] items-center gap-2 truncate p-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:text-primary sm:flex"
                  aria-label={isAdmin ? "Tableau de bord admin" : "Mon compte"}
                >
                  <UserRound size={22} />
                  <span className="hidden truncate xl:inline">
                    {session.user.name || session.user.email?.split("@")[0]}
                  </span>
                </button>
              </>
            ) : (
              <Link
                href="/compte"
                className="p-2 text-ink transition hover:text-primary"
                aria-label="Mon compte"
              >
                <UserRound size={22} />
              </Link>
            )}
            <button
              onClick={() => setCartOpen(true)}
              className="relative -mr-2 p-2 text-ink transition hover:text-primary sm:mr-0"
              aria-label="Panier"
            >
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Menu des catégories — ordinateur */}
        <div className="hidden border-t border-neutral-100 lg:block">
          <div className="mx-auto max-w-[1440px] px-8 xl:px-10">
            <CategoryPills menu={menu} />
          </div>
        </div>

        {/* Recherche — mobile */}
        <div className="px-4 pb-3 lg:hidden">
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500"
            />
            <input
              aria-label="Rechercher"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Rechercher"
              className="w-full bg-neutral-100 py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-neutral-500 focus:bg-neutral-200/70"
            />
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setMobileOpen(false)}
          />
          <nav className="relative flex w-80 max-w-[85vw] flex-col bg-white p-6 shadow-xl overflow-y-auto sm:w-96">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-xl text-ink">Menu</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Fermer">
                <X size={22} className="text-ink" />
              </button>
            </div>
            <div className="flex-1 space-y-1">
              {menu.map((item) => {
                const hasChildren = Boolean(item.sections?.length);
                const isExpanded = expandedCat === item.label;

                return (
                  <div key={item.label} className="overflow-hidden rounded-2xl">
                    {/* Category row */}
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 px-4 py-3 text-sm font-semibold text-ink"
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          onClick={() =>
                            setExpandedCat(isExpanded ? null : item.label)
                          }
                          className="flex h-10 w-10 items-center justify-center text-neutral-400"
                          aria-label={isExpanded ? "Réduire" : "Développer"}
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Expanded panel */}
                    {isExpanded && hasChildren && (
                      <div className="border-t border-neutral-50 bg-blush-50/60 px-3 pb-3 pt-2">
                        <div className="space-y-3">
                          {item.sections?.map((section) => (
                            <div key={`${item.label}-${section.title}`}>
                              <Link
                                href={section.href ?? item.href}
                                onClick={() => setMobileOpen(false)}
                                className="mb-1.5 block px-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400"
                              >
                                {section.title}
                              </Link>
                              <div className="space-y-0.5">
                                {section.links.map((link) => (
                                  <div key={`${section.title}-${link.href}`}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className={`flex items-center rounded-xl px-3 py-2 text-sm active:bg-blush-100 ${
                                        link.children?.length
                                          ? "font-semibold text-ink"
                                          : "text-neutral-700"
                                      }`}
                                    >
                                      {link.label}
                                    </Link>
                                    {link.children?.map((child) => (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="ml-4 flex items-center rounded-xl border-l border-blush-200 px-3 py-1.5 text-sm text-neutral-600 active:bg-blush-100"
                                      >
                                        {child.label}
                                      </Link>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="mt-2 block rounded-xl px-3 py-2 text-xs font-semibold text-blush-600 active:bg-blush-100"
                        >
                          Voir tout → {item.label}
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 border-t border-neutral-100 pt-4 space-y-2">
              <Link
                href="/compte"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-blush-50"
              >
                <UserRound size={16} /> Mon compte
              </Link>
              <Link
                href="/panier"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-blush-50"
              >
                <ShoppingBag size={16} /> Panier
              </Link>
            </div>
          </nav>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <AccountDrawer open={accountOpen} onClose={() => setAccountOpen(false)} />
    </>
  );
}
