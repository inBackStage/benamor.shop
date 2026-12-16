import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCategory, subLink } from "@/config/catalog";
import { ServiceIcon } from "@/components/brand";
import { Breadcrumbs } from "@/components/ProductBrowser";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/services/$category/")({
  loader: ({ params }) => {
    const c = getCategory(params.category);
    if (!c) throw notFound();
    return { id: c.id, title: c.name.fr, desc: c.tagline.fr };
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
  component: CategoryPage,
});

function CategoryPage() {
  const { id } = Route.useLoaderData();
  const c = getCategory(id)!;
  const { t, l } = useI18n();
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <Breadcrumbs items={[{ label: t("nav.home"), link: { to: "/" } }, { label: l(c.name) }]} />
      <h1 className="font-display text-3xl font-bold sm:text-5xl">{l(c.name)}</h1>
      <p className="mt-3 text-muted-foreground">{l(c.tagline)}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {c.subs.filter((s) => s.id !== "accounts").map((s) => (
          <Link key={s.id} {...(subLink(c.id, s) as React.ComponentProps<typeof Link>)} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-primary hover:shadow-glow">
            <ServiceIcon name={s.icon} />
            <span><span className="block font-display text-xl font-bold">{l(s.name)}</span><span className="text-sm text-muted-foreground">{l(s.description)}</span></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
