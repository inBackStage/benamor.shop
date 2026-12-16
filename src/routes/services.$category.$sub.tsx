import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCategory, getSub, productsFor } from "@/config/catalog";
import { Breadcrumbs, ProductBrowser } from "@/components/ProductBrowser";
import { useI18n } from "@/lib/i18n";
import { getProductPage } from "@/config/product-pages";
import { StoreProductPage } from "@/components/StoreProductPage";
import { useEffect } from "react";
import { recordRecent } from "@/lib/saved";

export const Route = createFileRoute("/services/$category/$sub")({
  loader: ({ params }) => {
    const c = getCategory(params.category);
    const s = getSub(params.category, params.sub);
    if (!c || !s) throw notFound();
    const page = getProductPage(c.id, s.id);
    return { cat: c.id, sub: s.id, title: page ? `${page.title.fr} — ${s.id === "accounts" ? "Comptes" : page.kind === "editions" ? "Éditions" : page.kind === "giftcards" ? "Cartes cadeaux" : page.rechargeSub ? `Recharge ${page.currency}` : "Abonnement"}` : s.name.fr, desc: s.description.fr };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — BEN AMOR` : "Indisponible — BEN AMOR" },
      { name: "description", content: loaderData?.desc ?? "" },
      { property: "og:title", content: loaderData ? `${loaderData.title} — BEN AMOR` : "Indisponible — BEN AMOR" },
      { property: "og:description", content: loaderData?.desc ?? "" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubPage,
});

function SubPage() {
  const { cat, sub, title } = Route.useLoaderData();
  useEffect(() => { recordRecent({ category: cat, sub, title, image: getProductPage(cat, sub)?.banner }); }, [cat, sub, title]);
  const c = getCategory(cat);
  const s = getSub(cat, sub);
  const { t, l } = useI18n();
  if (!c || !s) return null;
  const page = getProductPage(cat, sub);
  if (page) return <StoreProductPage key={`${cat}-${sub}`} page={page} category={cat} sub={sub} list={productsFor(cat, sub)} />;
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <Breadcrumbs items={[{ label: t("nav.home"), link: { to: "/" } }, { label: l(c.name), link: { to: "/services/$category", params: { category: c.id } } }, { label: l(s.name) }]} />
      <h1 className="font-display text-3xl font-bold sm:text-5xl">{l(s.name)}</h1>
      <p className="mb-8 mt-3 text-muted-foreground">{l(s.description)}</p>
      <ProductBrowser key={`${cat}-${sub}`} list={productsFor(cat, sub)} emptyName={s.name.fr} showFilters={false} />
    </main>
  );
}
