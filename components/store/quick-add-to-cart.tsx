"use client";

import { useState } from "react";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/catalog";

type QuickAddProduct = Pick<
  Product,
  | "id"
  | "name"
  | "description"
  | "price"
  | "salePrice"
  | "brandId"
  | "categoryId"
  | "images"
  | "stock"
  | "status"
  | "isNew"
  | "tags"
  | "variants"
  | "stones"
>;

export function QuickAddToCart({
  product,
  compact = false,
  block = false,
  plus = false,
}: Readonly<{
  product: QuickAddProduct;
  compact?: boolean;
  /** Bouton pleine largeur, bien visible (cartes produit). */
  block?: boolean;
  /** Petit bouton « + » carré, posé sur la photo (cartes produit). */
  plus?: boolean;
}>) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const outOfStock = product.stock <= 0;

  const handleAdd = () => {
    if (outOfStock) return;
    addItem(product, null, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  if (plus) {
    if (outOfStock) return null;
    return (
      <button
        type="button"
        onClick={handleAdd}
        className={`flex h-9 w-9 items-center justify-center border transition ${
          added
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-ink bg-white text-ink hover:bg-ink hover:text-white"
        }`}
        aria-label={`Ajouter ${product.name} au panier`}
      >
        {added ? <Check size={16} /> : <Plus size={18} />}
      </button>
    );
  }

  if (block) {
    return (
      <button
        type="button"
        onClick={handleAdd}
        disabled={outOfStock}
        className={`flex w-full items-center justify-center gap-2 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition disabled:cursor-not-allowed ${
          outOfStock
            ? "border-neutral-200 bg-neutral-100 text-neutral-400"
            : added
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-ink bg-white text-ink hover:bg-ink hover:text-white"
        }`}
        aria-label={
          outOfStock
            ? "Produit indisponible"
            : `Ajouter ${product.name} au panier`
        }
      >
        {added ? <Check size={16} /> : <ShoppingBag size={16} />}
        {outOfStock ? "Indisponible" : added ? "Ajouté au panier" : "Ajouter au panier"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={outOfStock}
      className={
        compact
          ? "inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          : "inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
      }
      aria-label={
        outOfStock ? "Produit en rupture" : "Ajouter ce produit au panier"
      }
    >
      {compact ? (
        added ? (
          <>
            <Check size={14} />
            Ajouté
          </>
        ) : outOfStock ? (
          <>
            <ShoppingBag size={14} />
            Rupture
          </>
        ) : (
          <>
            <ShoppingBag size={14} />
            Panier
          </>
        )
      ) : (
        <>
          {added ? <Check size={14} /> : <ShoppingBag size={14} />}
          {outOfStock ? "Rupture" : added ? "Ajouté" : "Panier"}
        </>
      )}
    </button>
  );
}
