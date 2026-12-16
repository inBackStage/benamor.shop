import { useState, type CSSProperties } from "react";
import { Check, Wifi } from "lucide-react";
import { operators, buildPlanMessage } from "@/config/offers";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./brand";
import { useI18n } from "@/lib/i18n";
import { operatorLogos } from "@/config/operator-logos";

import { formatTnd } from "@/lib/money";
import { Button } from "./ui/button";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function OffersSection({ initialOperator }: { initialOperator?: string }) {
  const { t } = useI18n();
  const [opId, setOpId] = useState(initialOperator ?? operators[0]?.id ?? "");
  const opIndex = Math.max(0, operators.findIndex((o) => o.id === opId));
  const op = operators[opIndex];
  const [sel, setSel] = useState(0);
  const plan = op?.plans[Math.min(sel, (op?.plans.length ?? 0) - 1)];
  if (!op || !plan) return null;

  return (
    <div className="rounded-3xl border border-primary/40 bg-card p-5 shadow-glow sm:p-8">
      <div
        role="tablist"
        aria-label={t("offers.operator")}
        className="relative mb-6 grid grid-cols-3 gap-2 rounded-xl bg-secondary p-1.5"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 rounded-lg bg-gradient-brand shadow-glow transition-transform duration-500"
          style={{
            width: "calc((100% - 28px) / 3)",
            transform: `translateX(calc(${opIndex} * (100% + 8px)))`,
            transitionTimingFunction: EASE,
            willChange: "transform",
          }}
        />
        {operators.map((o, i) => (
          <Button variant="ghost" type="button"
            key={o.id}
            role="tab"
            aria-selected={i === opIndex}
            onClick={() => {
              setOpId(o.id);
              setSel(0);
            }}
            className={`relative z-10 h-auto whitespace-normal rounded-lg px-2 py-2.5 font-display text-xs font-bold uppercase tracking-wide transition-colors duration-300 sm:text-sm ${
              i === opIndex ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
              <img src={operatorLogos[o.id]} alt="" className="h-7 w-7 rounded-md bg-background object-contain p-0.5" />
              {o.name}
            </span>
          </Button>
        ))}
      </div>

      {/* Re-keyed on operator so the staggered enter animation replays on every switch */}
      <div key={op.id} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {op.plans.map((p, i) => {
          const active = p === plan;
          return (
            <div key={p.data} className="animate-offer-in" style={{ "--i": i } as CSSProperties}>
              <Button variant="ghost" type="button"
                onClick={() => setSel(i)}
                aria-pressed={active}
                className={`relative block h-full w-full whitespace-normal rounded-2xl border p-4 text-left transition duration-500 hover:-translate-y-1 ${
                  active
                    ? "border-primary bg-accent/50 shadow-glow"
                    : "border-border bg-background/50 hover:border-primary/60"
                }`}
              >
                {active && <Check className="animate-check-pop absolute right-3 top-3 h-4 w-4 text-primary-glow" />}
                <Wifi className="h-5 w-5 text-primary-glow" aria-hidden />
                <p className="mt-2 font-display text-2xl font-bold">{p.data.split(" (")[0]}</p>
                {p.data.includes("(") && <p className="mt-1 text-xs text-muted-foreground">1-day validity</p>}
                <p className="font-display text-lg font-bold text-primary-glow">{formatTnd(p.price)}</p>
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-5 sm:flex-row">
        <p
          key={`${op.id}-${plan.data}`}
          className="animate-swap-in text-center text-sm text-muted-foreground"
        >
          {t("offers.selection")} : <span className="font-bold text-foreground">{op.name} {plan.data} — {formatTnd(plan.price)}</span>
        </p>
        <a
          key={`cta-${op.id}-${plan.data}`}
          href={whatsappLink(buildPlanMessage(op.name, plan))}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-swap-in inline-flex items-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-background transition duration-300 hover:brightness-110"
        >
          <WhatsAppIcon className="h-5 w-5" /> {t("products.order")}
        </a>
      </div>
    </div>
  );
}
