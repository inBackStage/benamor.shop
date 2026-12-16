import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Search, X } from "lucide-react";
import { SiteSidebar } from "./SiteSidebar";
import { useUser, signOut } from "@/lib/auth";
import { site, whatsappLink } from "@/config/site";
import { useI18n } from "@/lib/i18n";
import { ThemeToggle } from "@/lib/theme";
import { Logo, WhatsAppIcon } from "./brand";
import { GlobalSearch } from "./GlobalSearch";
import { Button } from "./ui/button";

function LangToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <Button variant="outline"
      type="button"
      onClick={() => setLang(lang === "fr" ? "en" : "fr")}
      aria-label={t("lang.switch")}
      title={t("lang.switch")}
      className="h-10 rounded-lg border border-border px-2.5 font-display text-xs font-bold uppercase tracking-wider text-muted-foreground transition hover:border-primary hover:text-foreground"
    >
      {lang === "fr" ? "Français" : "English"}
    </Button>
  );
}

export function SiteHeader() {
  const { t } = useI18n();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const user = useUser();
  const isHome = useLocation({ select: (l) => l.pathname === "/" });
  const waMsg = `Bonjour ${site.brand} 👋`;

  return (
    <header className="floating-header sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 xl:flex xl:gap-3">
        <div className="floating-controls flex min-w-0 items-center gap-2 shrink-0">
          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" onClick={() => setMenu(true)} aria-expanded={menu} aria-label={t("nav.menu")}><Menu /></Button>
          <Link to="/" aria-label="BEN AMOR" className={`floating-brand shrink-0${isHome ? " logo-premium" : ""}`}><Logo /></Link>
        </div>
        <div className="floating-search ml-auto hidden w-52 min-w-0 shrink-0 2xl:block"><GlobalSearch /></div>
        <div className="floating-controls flex shrink-0 items-center justify-end gap-1.5 xl:ml-auto 2xl:ml-0">
          <Button variant="outline" size="icon" type="button" onClick={() => setSearch((s) => !s)} aria-label={search ? t("search.close") : t("search.open")} className="h-10 w-10 shrink-0 text-muted-foreground 2xl:hidden">
            {search ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </Button>
          <LangToggle />
          <ThemeToggle />
          <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hidden h-10 w-10 place-items-center rounded-lg bg-whatsapp text-background transition hover:brightness-110 sm:grid">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          {user ? (
            <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => signOut()} aria-label={t("auth.logout")} title={t("auth.logout")}><LogOut className="h-5 w-5" /></Button>
          ) : (
            <Link to="/auth" aria-label={t("auth.signin")} className="flex h-10 items-center gap-1.5 rounded-lg border border-border px-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground"><LogIn className="h-4 w-4" /><span className="hidden sm:inline">{t("auth.signin")}</span></Link>
          )}
        </div>
      </div>
      {search && (
        <div className="floating-search animate-rise mx-auto mt-2 max-w-xl p-3 2xl:hidden">
          <GlobalSearch autoFocus onNavigate={() => setSearch(false)} />
        </div>
      )}
      <SiteSidebar open={menu} onOpenChange={setMenu} />
    </header>
  );
}
