import { AIOffersSlider } from "@/components/AIOffersSlider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Zap, ShieldCheck, CircleCheck, Headphones, ArrowRight, MessageSquareText, ListChecks, Send } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { gamePages } from "@/config/product-pages";
import { useI18n } from "@/lib/i18n";
import { WhatsAppIcon, Crown } from "@/components/brand";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FeaturedDeals } from "@/components/FeaturedDeals";

import { rechargeGames } from "@/config/game-order";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BEN AMOR — Recharge eFootball, Free Fire & mobile en Tunisie" },
      { name: "description", content: "BEN AMOR : GTA VI Standard Edition à 229,90 TND, jeux et recharges eFootball, Free Fire et Fortnite. Commande via WhatsApp en Tunisie." },
      { property: "og:title", content: "BEN AMOR — Gaming & recharges en Tunisie" },
      { property: "og:description", content: "Découvrez GTA VI, Fortnite et les recharges gaming BEN AMOR. Prix confirmés et commande via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const contactMsg = `Bonjour ${site.brand} 👋 J'ai une question.`;

function GlowButton({ children, onClick, href, variant = "primary" }: { children: ReactNode; onClick?: () => void; href?: string; variant?: "primary" | "ghost" | "whatsapp" }) {
  const cls = {
    primary: "bg-gradient-brand text-primary-foreground shadow-glow hover:shadow-[0_0_45px_-4px_var(--primary)]",
    ghost: "border border-primary/60 bg-background/40 text-foreground hover:bg-accent/60",
    whatsapp: "bg-whatsapp text-background hover:brightness-110",
  }[variant];
  const base = `group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider transition duration-300 hover:-translate-y-0.5 active:scale-95 [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)] ${cls}`;
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={base}>{children}</a>
  ) : (
    <button type="button" onClick={onClick} className={base}>{children}</button>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="mb-2 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.3em] text-primary-glow">
        <Crown className="h-3 w-5" /> {kicker}
      </p>
      <h2 className="font-display text-3xl font-bold sm:text-5xl">{title}</h2>
    </div>
  );
}

function Home() {
  const { t, l } = useI18n();
  return (
    <div className="overflow-x-hidden">
      <main id="top">
        <AIOffersSlider />
<FeaturedDeals />

        <section id="services" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker={t("home.servicesKicker")} title={t("home.servicesTitle")} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {rechargeGames.map(([id]) => {
                const g = gamePages[id];
                if (!g?.rechargeSub) return null;
                return (
                  <Link key={id} to="/services/$category/$sub" params={{ category: id, sub: g.rechargeSub }} className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-glow">
                    <div className="product-media aspect-[16/10] overflow-hidden">
                      {g.banner && <img src={g.banner} alt={l(g.title)} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
                    </div>
                    <div className="flex items-center justify-between gap-2 p-3">
                      <h3 className="min-w-0 truncate font-display text-sm font-bold uppercase sm:text-base">{l(g.title)}</h3>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary-glow transition group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-10 text-center">
              <GlowButton href={whatsappLink(contactMsg)} variant="ghost"><MessageSquareText className="h-4 w-4" /> {t("home.contactBtn")}</GlowButton>
            </div>
          </div>
        </section>

        <ReviewsSection />

        <section id="process" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionTitle kicker={t("home.processKicker")} title={t("home.processTitle")} />
            <ol className="grid gap-5 md:grid-cols-3">
              {([[ListChecks, "home.step1", "home.step1d"], [Send, "home.step2", "home.step2d"], [CircleCheck, "home.step3", "home.step3d"]] as const).map(([Icon, k, d], i) => (
                <li key={k} className="relative rounded-2xl border border-border bg-card/60 p-6">
                  <span className="font-brand text-5xl text-primary/40">0{i + 1}</span>
                  <Icon className="mt-2 h-7 w-7 text-primary-glow" aria-hidden />
                  <h3 className="mt-3 font-display text-xl font-bold uppercase">{t(k)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(d)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="confiance" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker={t("home.trustKicker")} title={t("home.trustTitle")} />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {([[Zap, "trust.fast", "trust.fastd"], [ShieldCheck, "trust.secure", "trust.secured"], [CircleCheck, "trust.reliable", "trust.reliabled"], [Headphones, "trust.support", "trust.supportd"]] as const).map(([Icon, k, d]) => (
                <div key={k} className="rounded-2xl border border-border bg-card p-5 text-center transition hover:border-primary/60">
                  <Icon className="mx-auto h-8 w-8 text-primary-glow" aria-hidden />
                  <h3 className="mt-3 font-display text-lg font-bold uppercase">{t(k)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(d)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 px-4 py-20">
          <div className="mx-auto max-w-3xl">
            <SectionTitle kicker={t("home.faqKicker")} title={t("home.faqTitle")} />
            <div className="space-y-3">
              {([["home.faq1q", "home.faq1a"], ["home.faq2q", "home.faq2a"], ["home.faq3q", "home.faq3a"], ["home.faq4q", "home.faq4a"]] as const).map(([q, a]) => (
                <details key={q} className="group rounded-2xl border border-border bg-card px-5 py-4 open:border-primary/60">
                  <summary className="cursor-pointer list-none font-display text-base font-bold marker:hidden [&::-webkit-details-marker]:hidden">{t(q)}</summary>
                  <p className="mt-3 text-sm text-muted-foreground">{t(a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 pt-8">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-primary/40 bg-card px-6 py-14 text-center">
            <div aria-hidden className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-[100px]" />
            <div aria-hidden className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-primary-glow/20 blur-[100px]" />
            <h2 className="relative font-display text-3xl font-bold sm:text-4xl">{t("home.ctaTitle")}</h2>
            <p className="relative mx-auto mt-3 max-w-md text-muted-foreground">{t("home.ctaText")}</p>
            <div className="relative mt-8">
              <GlowButton href={whatsappLink(contactMsg)} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> {t("home.ctaBtn")}</GlowButton>
            </div>
          </div>
        </section>
      </main>

      <a href={whatsappLink(contactMsg)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-24 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-background shadow-glow transition hover:scale-105 md:hidden">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
