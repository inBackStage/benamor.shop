import { Coins, Flame, Smartphone, UserRound, Gem, Tv, Music, Play, Gamepad2, Bot, Store, Code, Package, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import type { IconName } from "@/config/catalog";
import { useI18n } from "@/lib/i18n";
import logoAsset from "@/assets/ben-amor-logo-v2.jpg";
import { cn } from "@/lib/utils";

export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 28" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M4 24 L8 6 L18 16 L24 2 L30 16 L40 6 L44 24 Z" />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "md" | "xl" }) {
  const xl = size === "xl";
  return (
<img src={logoAsset} alt="BEN AMOR" width={472} height={472}
    className={cn("rounded-full object-cover", xl ? "mx-auto h-56 w-56 rounded-3xl shadow-glow sm:h-72 sm:w-72" : "h-11 w-11 border border-primary/60")} />
  );
}

const icons: Record<IconName, LucideIcon> = { coins: Coins, fire: Flame, phone: Smartphone, user: UserRound, gem: Gem, tv: Tv, music: Music, play: Play, gamepad: Gamepad2, bot: Bot, store: Store, code: Code, package: Package };

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return (
    <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-primary/70 bg-accent/40 shadow-glow", className)}>
      <Icon className="h-6 w-6 text-primary-glow" aria-hidden />
    </span>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function PaymentBadges() {
  // Text badges only — no operator logos are reproduced.
  const { t } = useI18n();
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t("payments.label")}>
      {site.payments.map((p) => (
        <li key={p} className="rounded-md border border-border bg-secondary px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {p}
        </li>
      ))}
    </ul>
  );
}
