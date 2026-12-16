import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, PackageOpen, Search, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { buildProductOrderMessage, canPurchase, formatTnd, filterProducts, getSub, streamingServicesFor, taxonomy, taxonomyCounts, type Product, type TaxonomyId } from "@/config/catalog";
import { Button } from "./ui/button";
import { site, whatsappLink } from "@/config/site";
import { useI18n } from "@/lib/i18n";
import { ServiceIcon, WhatsAppIcon } from "./brand";
import { FavoriteButton } from "@/lib/saved";

type BreadcrumbLink = { to: "/" } | { to: "/services/$category"; params: { category: string } };

export function Breadcrumbs({ items }: { items: { label: string; link?: BreadcrumbLink }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {it.link ? <Link {...it.link} className="hover:text-primary-glow">{it.label}</Link> : <span aria-current="page" className="font-semibold text-foreground">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ProductCard({ p, store = false }: { p: Product; store?: boolean }) {
  const { t, l, lang } = useI18n();
  const sub = getSub(p.category, p.sub);
  const msg = p.package || store ? buildProductOrderMessage(p) : `Bonjour ${site.brand}, je souhaite commander : ${p.name.fr}${p.price != null ? ` (${p.price} DT)` : ""}`;
  const ok = canPurchase(p);
  const editions = p.category === "gta-vi" && p.sub === "editions";
  return (
    <article className={`group flex h-full flex-col overflow-hidden border border-border bg-card transition duration-300 hover:-translate-y-1 ${store ? "rounded-lg hover:border-store-accent" : "rounded-2xl hover:border-primary/60 hover:shadow-glow"}`}>
      <div className="product-media relative grid aspect-[16/9] place-items-center overflow-hidden">
        {p.image ? <span className="artwork-float absolute inset-0 grid place-items-center p-2"><img src={p.image} alt="" loading="lazy" className="h-full w-full object-contain" /></span> : sub && <ServiceIcon name={sub.icon} />}
        <FavoriteButton id={p.id} className="absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className={store ? "flex min-w-0 flex-col items-start gap-2" : "flex items-start justify-between gap-2"}>
          <h3 className="min-w-0 break-words font-display text-lg font-bold leading-tight">{l(p.name)}</h3>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${ok ? "bg-whatsapp/15 text-whatsapp" : "bg-muted text-muted-foreground"}`}>
            {ok ? t("products.available") : editions ? t("store.outOfStock") : t("products.unavailable")}
          </span>
        </div>
        {p.short && <p className="mt-1 text-sm text-muted-foreground">{l(p.short)}</p>}
        <div className={`mt-auto flex gap-2 pt-4 ${store ? "flex-col" : "items-end justify-between"}`}>
          <p className="font-display text-xl font-bold text-primary-glow">
            {p.price != null ? (p.package || store ? formatTnd(p.price) : `${p.price.toLocaleString(lang)} DT`) : <span className="text-sm text-muted-foreground">{editions ? "—" : t("products.onRequest")}</span>}
            {p.oldPrice != null && <s className="ml-2 text-sm text-muted-foreground">{p.oldPrice} DT</s>}
          </p>
          {ok && (
            <Button asChild variant="whatsapp" size="sm" className="rounded-lg font-display text-xs font-bold uppercase">
              <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" /> {t("products.order")}</a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function EmptyOffers({ name }: { name: string }) {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl border border-dashed border-primary/40 bg-card/60 p-10 text-center">
      <PackageOpen className="mx-auto h-12 w-12 text-primary-glow" aria-hidden />
      <h2 className="mt-4 font-display text-2xl font-bold">{t("empty.title")}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">{t("empty.text")}</p>
      <a href={whatsappLink(`Bonjour ${site.brand} 👋 Je suis intéressé(e) par : ${name}`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 font-display text-sm font-bold uppercase text-background transition hover:brightness-110">
        <WhatsAppIcon className="h-5 w-5" /> {t("empty.cta")}
      </a>
    </div>
  );
}

function FilterList({ counts, selected, toggle, browseStreaming = false }: { counts: Record<TaxonomyId, number>; selected: TaxonomyId[]; toggle: (id: TaxonomyId) => void; browseStreaming?: boolean }) {
  const { t, l } = useI18n();
  const active = taxonomy.filter((x) => counts[x.id] > 0 || selected.includes(x.id) || (browseStreaming && x.id === "streaming"));
  const future = taxonomy.filter((x) => !active.includes(x));
  return (
    <fieldset>
      <legend className="mb-3 font-display text-sm font-bold uppercase tracking-wider">{t("filters.category")}</legend>
      <ul className="space-y-1">
        {active.map((x) => (
          <li key={x.id}>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-accent/50">
              <input type="checkbox" checked={selected.includes(x.id)} onChange={() => toggle(x.id)} className="h-4 w-4 accent-[var(--primary)]" />
              <span className="flex-1 text-sm font-semibold">{l(x.label)}</span>
              <span className="rounded bg-secondary px-2 py-0.5 text-xs text-muted-foreground">{counts[x.id]}</span>
            </label>
          </li>
        ))}
      </ul>
      {future.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("filters.future")}</p>
          <p className="text-sm text-muted-foreground/80">{future.map((x) => l(x.label)).join(" · ")}</p>
        </div>
      )}
    </fieldset>
  );
}

/** Search + category filters + product grid. Counts are computed from the current data and query. */
export function ProductBrowser({ list, initialQuery = "", emptyName, showFilters = true, onQueryChange, browseStreaming = false }: { list: Product[]; initialQuery?: string; emptyName: string; showFilters?: boolean; onQueryChange?: (q: string) => void; browseStreaming?: boolean }) {
  const { t, l, lang } = useI18n();
  const [q, setQ] = useState(initialQuery);
  const [tags, setTags] = useState<TaxonomyId[]>([]);
  const [open, setOpen] = useState(false);
  const counts = useMemo(() => taxonomyCounts(list, q, lang), [list, q, lang]);
  const shown = useMemo(() => filterProducts(list, q, tags, lang), [list, q, tags, lang]);
  const streamingServices = useMemo(() => browseStreaming ? streamingServicesFor(list, q, tags, lang) : [], [browseStreaming, list, q, tags, lang]);
  const toggle = (id: TaxonomyId) => setTags((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const setQuery = (v: string) => {
    setQ(v);
    onQueryChange?.(v);
  };

  if (list.length === 0) return <EmptyOffers name={emptyName} />;

  return (
    <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-8">
      {showFilters && (
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{t("filters.title")}</h2>
              {tags.length > 0 && <button type="button" onClick={() => setTags([])} className="text-xs font-bold text-primary-glow hover:underline">{t("filters.clear")}</button>}
            </div>
            <FilterList counts={counts} selected={tags} toggle={toggle} browseStreaming={browseStreaming} />
          </div>
        </aside>
      )}
      <div className={showFilters ? "" : "lg:col-span-2"}>
        <div className="mb-4 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input value={q} onChange={(e) => setQuery(e.target.value)} placeholder={t("products.searchIn")} aria-label={t("search.label")} className="h-11 w-full rounded-xl border border-input bg-card pl-9 pr-9 text-sm" />
            {q && (
              <button type="button" onClick={() => setQuery("")} aria-label={t("search.clear")} className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {showFilters && (
            <button type="button" onClick={() => setOpen(true)} className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> {t("filters.button")}
              {tags.length > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">{tags.length}</span>}
            </button>
          )}
        </div>

        {tags.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2" aria-label={t("filters.active")}>
            {tags.map((id) => {
              const tag = taxonomy.find((x) => x.id === id);
              if (!tag) return null;
              return <Button key={id} variant="outline" type="button" onClick={() => toggle(id)} aria-label={`${t("filters.remove")} ${l(tag.label)}`} className="h-auto gap-1 rounded-full border-primary/60 bg-accent/50 px-3 py-1 text-xs font-bold">
                {l(tag.label)} <X className="h-3 w-3" />
              </Button>;
            })}
          </div>
        )}

        <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">{shown.length} {t("products.count")}</p>

        {shown.length === 0 && streamingServices.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-muted-foreground">{t("products.none")}</p>
            <button type="button" onClick={() => { setQuery(""); setTags([]); }} className="mt-4 rounded-lg border border-primary/60 px-4 py-2 text-sm font-bold">{t("products.reset")}</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => <ProductCard key={p.id} p={p} />)}
            {streamingServices.map((service) => (
              <Button asChild key={`${service.category}/${service.sub}`} variant="outline" className="group h-auto flex-col items-stretch justify-start gap-0 overflow-hidden whitespace-normal rounded-lg p-0 text-left">
                <Link to="/services/$category/$sub" params={{ category: service.category, sub: service.sub }}>
                  <div className="product-media aspect-[16/9] overflow-hidden">
                    {service.banner && <img src={service.banner} alt={l(service.name)} loading="lazy" className="h-full w-full object-cover" />}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-bold">{l(service.name)}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t("empty.title")}</p>
                  </div>
                </Link>
              </Button>
            ))}
          </div>
        )}
      </div>

      {showFilters && (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="right" className="flex w-[min(90vw,22rem)] flex-col bg-card [&>button:last-child]:hidden">
            <div className="flex items-center justify-between">
              <SheetTitle className="font-display text-xl font-bold">{t("filters.title")}</SheetTitle>
              <button type="button" onClick={() => setOpen(false)} aria-label={t("filters.close")} className="grid h-9 w-9 place-items-center rounded-lg border border-border"><X className="h-4 w-4" /></button>
            </div>
            <SheetDescription className="sr-only">{t("filters.category")}</SheetDescription>
            <div className="flex-1 overflow-y-auto py-4"><FilterList counts={counts} selected={tags} toggle={toggle} browseStreaming={browseStreaming} /></div>
            <div className="flex gap-2 border-t border-border pt-4">
              <button type="button" onClick={() => setTags([])} className="flex-1 rounded-xl border border-border py-3 text-sm font-bold">{t("filters.clear")}</button>
              <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-xl bg-gradient-brand py-3 text-sm font-bold text-primary-foreground">{t("filters.apply")} ({shown.length})</button>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
