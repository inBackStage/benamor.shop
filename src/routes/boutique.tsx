import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/config/catalog";
import { ProductBrowser } from "@/components/ProductBrowser";
import { useI18n } from "@/lib/i18n";
import { RecentlyViewed } from "@/lib/saved";

export const Route = createFileRoute("/boutique")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => (typeof s["q"] === "string" ? { q: s["q"] } : {}),
  head: () => ({
    meta: [
      { title: "Boutique — BEN AMOR" },
      { name: "description", content: "Toutes les offres BEN AMOR : recherche et filtres par catégorie." },
      { property: "og:title", content: "Boutique — BEN AMOR" },
      { property: "og:description", content: "Toutes les offres BEN AMOR, commande via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { q } = Route.useSearch();
  const { t } = useI18n();
  return (
    <>
    <main className="mx-auto max-w-7xl px-4 py-12">
      <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.3em] text-primary-glow">{t("shop.kicker")}</p>
      <h1 className="mb-8 font-display text-3xl font-bold sm:text-5xl">{t("shop.title")}</h1>
      <ProductBrowser key={q} list={products} initialQuery={q ?? ""} emptyName="Boutique" browseStreaming />
    </main>
    <RecentlyViewed />
    </>
  );
}
