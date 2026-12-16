import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n";

// Guest-only browser storage (no customer accounts exist): favorites and recently viewed pages.
const FAV = "ba:favorites";
const RECENT = "ba:recent";
export const RECENT_LIMIT = 8;
export type RecentItem = { category: string; sub: string; title: string; image?: string | undefined };

function read<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]") as T[]; } catch { return []; }
}
function write(key: string, v: unknown) {
  localStorage.setItem(key, JSON.stringify(v));
  window.dispatchEvent(new Event("ba:saved"));
}

export function addRecent(list: RecentItem[], item: RecentItem, limit = RECENT_LIMIT) {
  return [item, ...list.filter((x) => !(x.category === item.category && x.sub === item.sub))].slice(0, limit);
}
export function toggleId(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [id, ...list];
}

function useStored<T>(key: string) {
  const [v, setV] = useState<T[]>([]);
  useEffect(() => {
    const sync = () => setV(read<T>(key));
    sync();
    window.addEventListener("ba:saved", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("ba:saved", sync); window.removeEventListener("storage", sync); };
  }, [key]);
  return v;
}

export const useFavorites = () => useStored<string>(FAV);
export const useRecent = () => useStored<RecentItem>(RECENT);
export const recordRecent = (item: RecentItem) => write(RECENT, addRecent(read<RecentItem>(RECENT), item));

export function FavoriteButton({ id, className = "" }: { id: string; className?: string }) {
  const favs = useFavorites();
  const { t } = useI18n();
  const on = favs.includes(id);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? t("fav.remove") : t("fav.add")}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); write(FAV, toggleId(read<string>(FAV), id)); }}
      className={`grid h-9 w-9 place-items-center rounded-full border border-border bg-card/90 backdrop-blur transition hover:scale-105 ${on ? "text-destructive" : "text-muted-foreground hover:text-foreground"} ${className}`}>
      <Heart className="h-4 w-4" fill={on ? "currentColor" : "none"} />
    </button>
  );
}

export function RecentlyViewed() {
  const items = useRecent();
  const { t } = useI18n();
  if (items.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-8" aria-labelledby="recent-heading">
      <h2 id="recent-heading" className="mb-4 font-display text-xl font-bold">{t("recent.title")}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {items.map((it) => (
          <Link key={`${it.category}/${it.sub}`} to="/services/$category/$sub" params={{ category: it.category, sub: it.sub }} className="product-media group w-44 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
            <div className="aspect-[16/9] overflow-hidden bg-secondary">{it.image && <img src={it.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />}</div>
            <p className="truncate p-2 text-sm font-semibold">{it.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
