import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { products } from "@/config/catalog";
import { ProductCard } from "@/components/ProductBrowser";
import { useFavorites, RecentlyViewed } from "@/lib/saved";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/favoris")({
  head: () => ({
    meta: [
      { title: "Favoris — BEN AMOR" },
      { name: "description", content: "Vos offres BEN AMOR favorites et consultées récemment." },
      { property: "og:title", content: "Favoris — BEN AMOR" },
      { property: "og:description", content: "Retrouvez vos offres BEN AMOR favorites." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Favorites,
});

function Favorites() {
  const ids = useFavorites();
  const { t } = useI18n();
  const list = ids.map((id) => products.find((p) => p.id === id)).filter((p) => p != null);
  return (
    <>
      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="mb-8 font-display text-3xl font-bold sm:text-5xl">{t("fav.title")}</h1>
        {list.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            <Heart className="mx-auto mb-3 h-10 w-10" aria-hidden />{t("fav.empty")}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
      </main>
      <RecentlyViewed />
    </>
  );
}
