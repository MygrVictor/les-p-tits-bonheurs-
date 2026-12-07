"use server";

import { revalidateCatalog } from "@/lib/catalog-cache";
import { auth } from "@/lib/auth";
import { isHiboutikConfigured, syncStockFromHiboutik } from "@/lib/hiboutik";

export type HiboutikSyncState = { message: string; ok: boolean } | null;

export async function syncHiboutikAction(
  _prev: HiboutikSyncState,
): Promise<HiboutikSyncState> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { ok: false, message: "Accès refusé." };
  }
  if (!isHiboutikConfigured()) {
    return { ok: false, message: "Hiboutik n'est pas configuré (.env)." };
  }
  try {
    const r = await syncStockFromHiboutik({ withImages: true });
    revalidateCatalog();
    const missing = r.unmatchedSiteSkus.length
      ? ` — ${r.unmatchedSiteSkus.length} réf. absentes de la caisse (${r.unmatchedSiteSkus.slice(0, 5).join(", ")}${r.unmatchedSiteSkus.length > 5 ? "…" : ""})`
      : "";
    const unmapped = r.unmappedCategories.length
      ? ` ⚠ Catégories Hiboutik sans équivalent sur le site : ${r.unmappedCategories.join(", ")}.`
      : "";
    return {
      ok: true,
      message: `${r.created} nouveaux produits créés (en brouillon), ${r.matched} produits liés, ${r.recategorized} produits re-classés dans les bonnes catégories, ${r.updated} stocks mis à jour, ${r.renamed} noms recopiés de la caisse, ${r.archived} produits archivés dans la caisse masqués, ${r.imagesImported} produits avec photos importées${r.imagesRemaining > 0 ? ` (${r.imagesRemaining} restants : relance la synchro)` : ""}${missing}.${unmapped}`,
    };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Échec de la synchronisation Hiboutik." };
  }
}
