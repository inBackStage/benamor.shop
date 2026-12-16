import { useId, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { searchCatalog } from "@/config/catalog";
import { useI18n } from "@/lib/i18n";
import { Button } from "./ui/button";

export function GlobalSearch({ autoFocus, onNavigate }: { autoFocus?: boolean; onNavigate?: () => void }) {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const results = useMemo(() => searchCatalog(q, lang), [q, lang]);
  const kind = { category: t("search.typeCategory"), sub: t("search.typeSub"), product: t("search.typeProduct") };

  const done = () => {
    setOpen(false);
    setQ("");
    onNavigate?.();
  };

  return (
    <div className="relative w-full" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!q.trim()) return;
          navigate({ to: "/boutique", search: { q: q.trim() } });
          done();
        }}
      >
        <label className="sr-only" htmlFor={`${listId}-in`}>{t("search.label")}</label>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id={`${listId}-in`}
          ref={inputRef}
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder={t("search.placeholder")}
          aria-controls={listId}
          aria-expanded={open && q.trim().length > 0}
          role="combobox"
          aria-autocomplete="list"
          className="h-10 w-full rounded-lg border border-input bg-secondary pl-9 pr-9 text-sm placeholder:text-muted-foreground/80"
        />
        {q && (
          <Button variant="ghost" size="icon"
            type="button"
            onClick={() => {
              setQ("");
              inputRef.current?.focus();
            }}
            aria-label={t("search.clear")}
            className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </form>
      {open && q.trim() && (
        <div id={listId} role="listbox" className="animate-swap-in absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-glow">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">
              {t("search.none")} « {q.trim()} »
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto py-1">
              {results.map((r) => (
                <li key={r.id} role="option" aria-selected={false}>
                  <Link {...r.link} onClick={done} className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-accent focus:bg-accent focus:outline-none">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{r.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>
                    </span>
                    <span className="shrink-0 rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{kind[r.kind]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link to="/boutique" search={{ q: q.trim() }} onClick={done} className="block border-t border-border px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-primary-glow hover:bg-accent">
            {t("search.seeAll")}
          </Link>
        </div>
      )}
    </div>
  );
}
