import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ImageIcon, PackageOpen, UserRound } from "lucide-react";
import { buildProductOrderMessage, canPurchase, formatTnd, type Product } from "@/config/catalog";
import type { ProductPage } from "@/config/product-pages";
import { site, whatsappLink } from "@/config/site";
import { useI18n } from "@/lib/i18n";
import { Button } from "./ui/button";
import { Breadcrumbs, ProductCard } from "./ProductBrowser";
import { WhatsAppIcon } from "./brand";
import { FavoriteButton } from "@/lib/saved";
import playstationLogo from "@/assets/playstation-logo.webp";
import xboxLogo from "@/assets/xbox-floating.webp";

const platforms = [
  { id: "playstation", label: "PlayStation", logo: playstationLogo, invert: true },
  { id: "xbox", label: "Xbox", logo: xboxLogo, invert: false },
] as const;

function PlatformPicker({ value, onChange }: { value: string | undefined; onChange: (id: string) => void }) {
  const { l } = useI18n();
  return (
    <section aria-labelledby="platform-heading" className="mb-8">
      <h2 id="platform-heading" className="mb-4 font-display text-2xl font-bold sm:text-3xl">{l({ fr: "Choisis ta plateforme", en: "Choose platform" })}</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {platforms.map((pl) => {
          const active = value === pl.id;
          return (
            <Button key={pl.id} variant="package" type="button" aria-pressed={active} onClick={() => onChange(pl.id)} className={`platform-card group relative flex h-auto flex-col items-center gap-3 overflow-hidden rounded-xl border bg-card p-4 transition duration-300 hover:-translate-y-1 sm:p-6 ${active ? "border-store-accent" : "border-border hover:border-store-accent/60"}`}>
              <span className="platform-logo grid aspect-[16/7] w-full place-items-center"><img src={pl.logo} alt="" width={160} height={160} loading="lazy" className={`platform-logo-image object-contain transition duration-300 group-hover:scale-105 ${pl.invert ? "platform-logo-invert" : ""}`} /></span>
              <span className="font-display text-lg font-bold sm:text-xl">{pl.label}</span>
              <span className={`absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full border ${active ? "border-store-accent bg-store-accent text-store-on-accent" : "border-border bg-card"}`} aria-hidden>{active && <Check className="h-3.5 w-3.5" />}</span>
            </Button>
          );
        })}
      </div>
    </section>
  );
}

export function StoreBanner({ page }: { page: ProductPage }) {
  const { l, t } = useI18n();
  return (
    <div className={`store-banner product-media overflow-hidden${page.banner?.includes("efootball-cover.jpg") ? " efootball-banner" : ""}`}>
      {page.banner ? (
        <img src={page.banner} alt={l(page.title)} width={1200} height={560} fetchPriority="high" decoding="async" className={page.banner?.includes("efootball-cover.jpg") ? "artwork-float block aspect-video w-full object-contain object-center" : "aspect-[21/9] w-full object-cover"} />
      ) : (
        <div className="flex aspect-[21/9] items-center justify-center gap-3 bg-store-surface text-muted-foreground">
          <ImageIcon className="h-6 w-6" aria-hidden />
          <span className="text-sm">{t("store.artwork")}</span>
        </div>
      )}
    </div>
  );
}

function ComingSoon({ accounts, name }: { accounts: boolean; name: string }) {
  const { t } = useI18n();
  const Icon = accounts ? UserRound : PackageOpen;
  return (
    <section className="flex flex-col items-center border-y border-border py-14 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-lg bg-store-surface text-store-accent"><Icon className="h-8 w-8" aria-hidden /></div>
      <h2 className="mt-5 font-display text-3xl font-bold uppercase">{t("store.soon")}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t("store.soonText")}</p>
      <Button asChild variant="outline" className="mt-6 h-11 border-store-accent/50 px-5">
        <a href={whatsappLink(`Bonjour ${site.brand} 👋 Je suis intéressé(e) par : ${name}`)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {t("empty.cta")}
        </a>
      </Button>
    </section>
  );
}

function PurchaseSummary({ product, page, mobile = false }: { product: Product; page: ProductPage; mobile?: boolean }) {
  const { t, l } = useI18n();
  const available = canPurchase(product);
  const amount = product.price != null ? formatTnd(product.price) : page.kind === "editions" ? "—" : t("products.onRequest");
  const unavailable = page.kind === "editions" ? t("store.outOfStock") : t("products.unavailable");
  const label = l(product.package ?? product.name);
  return (
    <div data-testid={mobile ? "mobile-summary" : "desktop-summary"} className={mobile ? "store-purchase-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-4 pt-3 shadow-sm md:hidden" : "sticky top-24 rounded-lg border border-border bg-card p-6"}>
      {mobile ? (
        <>
          <div className="mb-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3" aria-live="polite" aria-atomic="true">
            <p className="min-w-0 truncate text-sm font-semibold">{l(page.title)} · {label}</p>
            <p className="shrink-0 font-display text-xl font-bold text-store-accent">{amount}</p>
          </div>
          <Button asChild={available} disabled={!available} variant="purchase" className="h-11 w-full font-bold">
            {available ? <a href={whatsappLink(buildProductOrderMessage(product))} target="_blank" rel="noopener noreferrer">{t("store.buy")} <ArrowUpRight /></a> : unavailable}
          </Button>
        </>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase text-muted-foreground">{t("store.selected")}</p>
          <div aria-live="polite" aria-atomic="true">
            <div className="mt-3 flex items-start justify-between gap-2"><h3 className="font-display text-2xl font-bold">{label}</h3><FavoriteButton id={product.id} /></div>
            <p className="mt-1 text-sm text-muted-foreground">{l(page.title)}</p>
            {product.bonusQuantity && <p className="mt-2 text-sm text-store-accent">+ {product.bonusQuantity} {t("store.bonus")}</p>}
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-5">
              <span className="text-sm text-muted-foreground">{t("store.total")}</span>
              <span className="font-display text-2xl font-bold text-store-accent">{amount}</span>
            </div>
          </div>
          <Button asChild={available} disabled={!available} variant="purchase" className="mt-5 h-12 w-full font-bold">
            {available ? <a href={whatsappLink(buildProductOrderMessage(product))} target="_blank" rel="noopener noreferrer">{t("store.buy")} <ArrowUpRight /></a> : unavailable}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">{t("order.title")}</p>
        </>
      )}
    </div>
  );
}

export function StoreProductPage({ page, category, sub, list: fullList }: { page: ProductPage; category: string; sub: string; list: Product[] }) {
  const { t, l } = useI18n();
  const editions = page.kind === "editions";
  const [platform, setPlatform] = useState<string>();
  const list = editions ? (platform ? fullList.filter((p) => p.attributes?.["platform"] === platform) : []) : fullList;
  const specialOffers = category === "efootball" && sub === "coins"
    ? list.filter((p) => p.attributes?.offerType === "special")
    : [];
  const regularList = list.filter((p) => p.attributes?.offerType !== "special");
  const [selectedId, setSelectedId] = useState(regularList.find((p) => p.availability === "available")?.id ?? regularList[0]?.id);
  const selected = list.find((p) => p.id === selectedId) ?? list[0];
  const accounts = sub === "accounts";
  const service = !page.rechargeSub;
  const choosePlatform = (id: string) => {
    setPlatform(id);
    const next = fullList.filter((p) => p.attributes?.["platform"] === id);
    setSelectedId((next.find((p) => p.availability === "available") ?? next[0])?.id);
  };
  const sectionName = accounts ? t("side.accounts") : editions ? t("store.editions") : service ? t("store.subscription") : t("side.recharge");

  return (
    <main className="store-page mx-auto max-w-6xl px-4 pb-12 pt-5 sm:pt-8" data-theme={page.theme}>
      <StoreBanner page={page} />
      <div className="mt-5">
        <Breadcrumbs items={[{ label: t("nav.home"), link: { to: "/" } }, { label: l(page.title), link: { to: "/services/$category", params: { category } } }, { label: sectionName }]} />
      </div>
      <div className="mb-7 border-b border-border">
        <p className="mb-2 text-xs font-bold uppercase text-store-accent">{sectionName}</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{l(page.title)}</h1>
        {!accounts && page.currency && <p className="mt-2 text-base text-muted-foreground">{page.currency}</p>}
        {page.rechargeSub ? (
          <nav aria-label={l(page.title)} className="mt-5 flex gap-7 text-sm font-bold">
            {[{ id: page.rechargeSub, label: t("side.recharge") }].map((item) => (
              <Link key={item.id} to="/services/$category/$sub" params={{ category, sub: item.id }} aria-current={sub === item.id ? "page" : undefined} className={`border-b-2 pb-3 transition-colors ${sub === item.id ? "border-store-accent text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{item.label}</Link>
            ))}
          </nav>
        ) : <div className="h-5" />}
      </div>

      {editions && <PlatformPicker value={platform} onChange={choosePlatform} />}
      {editions && !platform ? null : !selected ? <>
        {page.previewArtwork && !accounts && page.artwork && <div className="store-package mx-auto w-full max-w-sm" aria-label={page.currency}><div className="product-media relative aspect-[4/3]"><span className="artwork-float absolute inset-0 flex items-center justify-center p-4"><img src={page.artwork} alt={page.currency} width={400} height={300} loading="lazy" decoding="async" className="h-full w-full object-contain" /></span></div></div>}
        {page.theme === "fortnite" && !accounts && page.artwork && <div className="store-package mx-auto w-full max-w-sm" aria-label="V-Bucks"><div className="product-media relative aspect-[4/3]"><span className="artwork-float absolute inset-0 flex items-center justify-center p-4"><img src={page.artwork} alt="V-Bucks" width={400} height={320} className="h-full w-full object-contain" /></span></div></div>}
        <ComingSoon accounts={accounts} name={`${l(page.title)} — ${sectionName}`} />
      </> : accounts ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.id} p={p} store />)}
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_19rem] lg:gap-9">
          <section className="min-w-0" aria-labelledby="packages-heading">
            {specialOffers.length > 0 && (
              <section className="mt-10 rounded-xl border border-store-accent/40 bg-store-accent/5 p-4 sm:p-6" aria-labelledby="special-offers-heading">
                <h2 id="special-offers-heading" className="mb-5 font-display text-xl font-bold text-store-accent sm:text-2xl">
                  {l({ fr: "OFFRES SPÉCIALES", en: "SPECIAL OFFERS" })}
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" data-testid="special-offers-grid">
                  {specialOffers.map((p) => {
                    const active = p.id === selected?.id;
                    const artwork = page.artwork;
                    return (
                      <Button key={p.id} type="button" variant="package" aria-pressed={active}
                        aria-label={`${l(p.package ?? p.name)} — ${formatTnd(p.price!)}`}
                        onClick={() => setSelectedId(p.id)}
                        className="store-package relative h-full overflow-hidden rounded-lg border border-store-accent/40 transition duration-200 hover:border-store-accent">
                        <div className="product-media relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
                          {artwork && (
                            <span className="artwork-float absolute inset-0 flex items-center justify-center p-2">
                              <img src={artwork} alt={page.currency || l(page.title)} width={400} height={300} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                            </span>
                          )}
                          <span className="absolute right-2 top-2 rounded-full bg-store-accent px-2 py-1 text-[10px] font-bold text-store-on-accent">SPECIAL</span>
                          {active && <span className="absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-store-accent text-store-on-accent"><Check className="h-3.5 w-3.5" /></span>}
                        </div>
                        <div className="w-full flex-1 p-3 sm:p-4">
                          <h3 className="break-words font-display text-lg font-bold sm:text-xl">{l(p.package ?? p.name)}</h3>
                          <p className="mt-2 font-display text-base font-bold text-store-accent sm:text-lg">{formatTnd(p.price!)}</p>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </section>
            )}
            <h2 id="packages-heading" className="mb-4 font-display text-lg font-bold">{editions ? t("store.editions") : service ? t("store.subscription") : t("store.packages")}</h2>
            <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${editions ? "" : "lg:grid-cols-3"}`} data-testid="package-grid">
              {regularList.map((p) => {
                const active = p.id === selected.id;
                const artwork = editions ? p.image : page.artwork ?? (service ? page.banner : undefined);
                return (
                  <Button key={p.id} type="button" variant="package" aria-pressed={active} aria-label={`${l(p.package ?? p.name)} — ${p.price != null ? formatTnd(p.price) : t("products.onRequest")}`} onClick={() => setSelectedId(p.id)} className="store-package relative h-full overflow-hidden rounded-lg transition duration-200">
                    <div className={`product-media relative flex w-full items-center justify-center overflow-hidden ${editions ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                      {artwork ? <span className={`artwork-float${editions ? " edition-float" : ""} absolute inset-0 flex items-center justify-center ${editions ? "p-3 sm:p-4" : "p-2"}`}><img src={artwork} alt={editions ? l(p.package ?? p.name) : page.currency || l(page.title)} width={400} height={300} loading="lazy" decoding="async" className="h-full w-full object-contain" /></span> : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground"><ImageIcon className="h-7 w-7" aria-hidden /><span className="text-xs font-normal">{t("store.artwork")}</span></div>
                      )}
                      <span className={`absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full border ${active ? "border-store-accent bg-store-accent text-store-on-accent" : "border-border bg-card"}`} aria-hidden>{active && <Check className="h-3.5 w-3.5" />}</span>
                    </div>
                    <div className="w-full flex-1 p-3 sm:p-4">
                      <h3 className="break-words font-display text-lg font-bold sm:text-xl">{l(p.package ?? p.name)}</h3>
                      {editions && <p className={`mt-2 text-xs font-bold ${canPurchase(p) ? "text-whatsapp" : "text-muted-foreground"}`}>{canPurchase(p) ? t("products.available") : t("store.outOfStock")}</p>}
                      {p.bonusQuantity && <p className="mt-1 text-xs text-store-accent">+ {p.bonusQuantity} {t("store.bonus")}</p>}
                      <p className="mt-2 font-display text-base font-bold text-store-accent sm:text-lg">{p.price != null ? formatTnd(p.price) : editions ? "—" : t("products.onRequest")}</p>
                    </div>
                  </Button>
                );
              })}
            </div>

          </section>
          <aside className="hidden md:block"><PurchaseSummary product={selected} page={page} /></aside>
          <PurchaseSummary product={selected} page={page} mobile />
        </div>
      )}
    </main>
  );
}