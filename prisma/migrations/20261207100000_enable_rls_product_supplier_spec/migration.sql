-- Alerte Supabase « rls_disabled_in_public » : la table créée le 22/10 était
-- lisible et modifiable via l'API publique de Supabase. Les autres tables ont
-- déjà la RLS activée, sans politique : seul le rôle serveur (postgres,
-- BYPASSRLS, utilisé par Prisma) y accède, ce qui ne change rien pour le site.
ALTER TABLE "ProductSupplierSpec" ENABLE ROW LEVEL SECURITY;
