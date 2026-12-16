import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { PaymentBadges } from "@/components/brand";
import { OffersSection } from "@/components/OffersSection";
import { resolveOperatorId } from "@/config/offers";

export const Route = createFileRoute("/offres")({
  validateSearch: (search: Record<string, unknown>): { operator?: string } => {
    const operator = resolveOperatorId(search["operator"]);
    return operator ? { operator } : {};
  },
  head: () => ({
    meta: [
      { title: "Forfaits internet Ooredoo, Orange, TT — BEN AMOR" },
      { name: "description", content: "Choisis ton forfait internet mobile Ooredoo, Tunisie Telecom ou Orange et commande directement sur WhatsApp avec BEN AMOR." },
      { property: "og:title", content: "Forfaits internet mobile — BEN AMOR" },
      { property: "og:description", content: "Forfaits Ooredoo, Tunisie Telecom et Orange dès 3,50 TND. Commande WhatsApp directe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OffresPage,
});

function OffresPage() {
  const { t } = useI18n();
  const { operator } = Route.useSearch();
  return (
    <div className="overflow-x-hidden">
      <main className="px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.3em] text-primary-glow">{t("offers.kicker")}</p>
            <h1 className="font-display text-3xl font-bold sm:text-5xl">{t("offers.title")}</h1>
          </div>
          <OffersSection key={operator ?? "default"} {...(operator ? { initialOperator: operator } : {})} />
          <div className="mt-8 text-center">
            <p className="mb-3 font-display text-sm font-bold uppercase">{t("payments.title")}</p>
            <div className="flex justify-center"><PaymentBadges /></div>
          </div>
        </div>
      </main>
    </div>
  );
}
