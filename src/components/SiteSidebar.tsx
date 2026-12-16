import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, ChevronDown, Home, Music, Package, Tv, Coins, Layers } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { useI18n } from "@/lib/i18n";
import { Logo } from "./brand";
import { cn } from "@/lib/utils";
import { sidebarOperators } from "@/config/offers";
import { operatorLogos } from "@/config/operator-logos";
import { Button } from "./ui/button";
import { rechargeGames } from "@/config/game-order";

type Leaf = { label: string; cat: string; sub: string };

function Group({ icon, label, children, depth = 0 }: { icon?: ReactNode; label: string; children: ReactNode; depth?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <Button variant="ghost" type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className={cn("h-auto w-full justify-start gap-2.5 rounded-md px-2 py-2 text-left text-sm font-semibold transition hover:bg-accent/50", depth && "text-muted-foreground")}>
        {icon}<span className="flex-1">{label}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </Button>
      {open && <ul className="ml-4 border-l border-border/60 pl-2 animate-rise">{children}</ul>}
    </li>
  );
}

export function SiteSidebar({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t, lang, setLang } = useI18n();
  const close = () => onOpenChange(false);
  const leaf = (x: Leaf) => (
    <li key={x.cat + x.sub}>
      <Link to="/services/$category/$sub" params={{ category: x.cat, sub: x.sub }} onClick={close}
        className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition hover:bg-accent/50 hover:text-foreground" activeProps={{ className: "text-foreground" }}>
        {x.label}
      </Link>
    </li>
  );
  const ic = "h-4 w-4 text-primary-glow";
  const games = rechargeGames;
  const subFor = (g: string, kind: "accounts" | "topup" | "items") =>
    g === "efootball" ? (kind === "accounts" ? "accounts" : kind === "topup" ? "coins" : null)
    : g === "free-fire" ? (kind === "accounts" ? "accounts" : kind === "topup" ? "diamonds" : null)
    : g === "fortnite" ? (kind === "accounts" ? "accounts" : kind === "topup" ? "v-bucks" : null)
    : kind;
  const gaming = (kind: "accounts" | "topup" | "items") =>
    games.flatMap(([id, name]) => { const s = subFor(id, kind); return s ? [leaf({ label: name, cat: id, sub: s })] : []; });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-80 overflow-y-auto p-4">
        <SheetHeader className="mb-2 flex-row items-center gap-3 p-0">
          <Logo /><SheetTitle className="font-display">BEN AMOR</SheetTitle>
        </SheetHeader>
        <nav aria-label={t("nav.main")}>
          <ul className="space-y-0.5">
            <li><Link to="/" onClick={close} className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-semibold hover:bg-accent/50"><Home className={ic} />{t("nav.home")}</Link></li>
            <li><Link to="/services/$category/$sub" params={{ category: "gta-vi", sub: "editions" }} onClick={close} className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-semibold hover:bg-accent/50"><Package className={ic} />GTA VI</Link></li>
            <Group icon={<Layers className={ic} />} label={t("nav.plans")}>
              {sidebarOperators.map((operator) => (
                <li key={operator.id}>
                  <Button asChild variant="ghost" className="h-auto w-full justify-start gap-2.5 px-2 py-1.5 text-sm text-muted-foreground">
                    <Link to="/offres" search={{ operator: operator.id }} onClick={close}>
                      <img src={operatorLogos[operator.id]} alt="" className="h-7 w-7 shrink-0 rounded-md bg-background object-contain p-0.5" />
                      {operator.name}
                    </Link>
                  </Button>
                </li>
              ))}
            </Group>
            <li className="flex gap-1 px-2 py-2">
              {(["fr", "en"] as const).map((l) => (
                <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={cn("rounded-md border px-2.5 py-1 text-xs font-bold uppercase", lang === l ? "border-primary text-foreground" : "border-border text-muted-foreground")}>
                  {l === "fr" ? "Français" : "English"}
                </button>
              ))}
            </li>
          </ul>
          <p className="mt-4 px-2 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("side.subs")}</p>
          <ul className="space-y-0.5">
            <Group icon={<Tv className={ic} />} label={t("side.video")}>
              {leaf({ label: "Netflix", cat: "gaming", sub: "netflix" })}
              {leaf({ label: "Crunchyroll", cat: "gaming", sub: "crunchyroll" })}
              {leaf({ label: "YouTube Premium", cat: "gaming", sub: "youtube-premium" })}
            </Group>
            <Group icon={<Bot className={ic} />} label="AI">
              {leaf({ label: "ChatGPT Plus", cat: "ai", sub: "chatgpt-plus" })}
              {leaf({ label: "Gemini Pro", cat: "ai", sub: "gemini-pro" })}
              {leaf({ label: "Canva AI", cat: "ai", sub: "canva-ai" })}
              {leaf({ label: "Claude Pro", cat: "ai", sub: "claude-pro" })}
            </Group>
            <Group icon={<Music className={ic} />} label={t("side.music")}>
              {leaf({ label: "Spotify Premium", cat: "gaming", sub: "spotify" })}
            </Group>
          </ul>
          <p className="mt-4 px-2 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("side.gaming")}</p>
          <ul className="space-y-0.5">
            <Group icon={<Coins className={ic} />} label={t("side.recharge")}>{gaming("topup")}</Group>
<Group icon={<Package className={ic} />} label="Gift Cards">
  {leaf({ label: "PlayStation", cat: "gift-cards", sub: "playstation" })}
</Group>
<Group icon={<Tv className={ic} />} label="Game Pass">
  {leaf({ label: "Xbox Game Pass", cat: "game-pass", sub: "xbox" })}
  {leaf({ label: "PC Xbox Game Pass", cat: "game-pass", sub: "pc" })}
</Group>          
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
