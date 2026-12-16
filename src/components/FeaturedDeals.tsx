import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { featuredDeals } from "@/config/featured-deals";
import { canPurchase, formatTnd, productsFor } from "@/config/catalog";
import { getProductPage } from "@/config/product-pages";
import { useI18n } from "@/lib/i18n";
import { operators } from "@/config/offers";
import ooredooLogo from "@/assets/ooredoo-logo.png";
import orangeLogo from "@/assets/orange-logo.png";
import ttLogo from "@/assets/tunisie-telecom-logo.png";
import { Button } from "./ui/button";

const planFrom = Math.min(...operators.flatMap((op) => op.plans.map((p) => p.price)));

export function FeaturedDeals() {
  const { t, l } = useI18n();
  return (
    <section className="px-4 pb-8 pt-12" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-primary-glow"><Sparkles className="h-4 w-4" aria-hidden /> BEN AMOR</p>
            <h2 id="featured-heading" className="font-display text-3xl font-bold sm:text-4xl">BEST SELLERS</h2>
          </div>
          <Button asChild variant="ghost" size="icon" className="shrink-0 rounded-full" title={t("nav.shop")}><Link to="/boutique" aria-label={t("nav.shop")}><ArrowUpRight /></Link></Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredDeals.map((deal) => {
            if (deal.kind === "plans") return (
              <Button asChild key="plans" variant="ghost" className="featured-deal group relative isolate h-auto min-h-72 items-end justify-start overflow-hidden whitespace-normal rounded-lg border border-border bg-card p-0 text-left md:min-h-80">
                <Link to="/offres">
                  <div className="absolute inset-x-0 top-8 flex items-center justify-center gap-4 px-6" aria-hidden>
                    {[ttLogo, ooredooLogo, orangeLogo].map((logo) => <img key={logo} src={logo} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-2xl bg-cover-foreground object-contain p-2 shadow-lg transition-transform duration-500 group-hover:-translate-y-1" />)}
                  </div>
                  <div className="relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-end gap-3 p-5 sm:p-6">
                    <div className="min-w-0">
                      <h3 className="font-display text-3xl font-bold">{t("nav.plans")}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">Tunisie Telecom · Ooredoo · Orange</p>
                      <p className="mt-4 font-display text-xl font-bold">{formatTnd(planFrom)}+</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-primary/15"><ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </div>
                </Link>
              </Button>
            );
            const page = getProductPage(deal.category, deal.sub);
            if (!page) return null;
            const product = productsFor(deal.category, deal.sub).find((p) => p.id === deal.productId);
            return (
              <Button asChild key={deal.category} variant="ghost" className="featured-deal group relative isolate h-auto min-h-72 items-end justify-start overflow-hidden whitespace-normal rounded-lg border border-border p-0 text-left md:min-h-80">
                <Link to="/services/$category/$sub" params={{ category: deal.category, sub: deal.sub }}>
                  <img src={page.banner} alt={l(page.title)} width={1200} height={675} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="featured-scrim absolute inset-0" aria-hidden />
                  {deal.featured && <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-primary-glow/50 bg-card/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-md"><Sparkles className="h-3.5 w-3.5" />{t("deals.featured")}</span>}
                  <div className="relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-end gap-3 p-5 sm:p-6">
                    <div className="min-w-0 text-cover-foreground">
                      <h3 className="font-display text-3xl font-bold">{l(page.title)}</h3>
                      <p className="mt-1 text-sm text-cover-muted">{product ? l(product.package) : `${page.currency} · ${t("side.recharge")}`}</p>
                      <p className="mt-4 font-display text-xl font-bold">{product && canPurchase(product) && product.price != null ? formatTnd(product.price) : t("store.soon")}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cover-muted/50 bg-cover-foreground/10 text-cover-foreground backdrop-blur-md"><ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </div>
                </Link>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}