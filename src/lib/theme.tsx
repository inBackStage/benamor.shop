import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useI18n } from "./i18n";
import { Button } from "@/components/ui/button";

export const THEME_KEY = "ba-theme";

export function ThemeToggle() {
  const { t } = useI18n();
  const [light, setLight] = useState(false);
  useEffect(() => {
    let next = false;
    try { next = localStorage.getItem(THEME_KEY) === "light"; } catch { /* Storage may be unavailable. */ }
    document.documentElement.classList.toggle("light", next);
    setLight(next);
  }, []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try { localStorage.setItem(THEME_KEY, next ? "light" : "dark"); } catch { /* Keep the current theme in memory. */ }
  };
  return (
    <Button variant="outline" size="icon"
      type="button"
      onClick={toggle}
      aria-label={light ? t("theme.toDark") : t("theme.toLight")}
      title={light ? t("theme.toDark") : t("theme.toLight")}
      className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition hover:border-primary hover:text-foreground"
    >
      {light ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </Button>
  );
}
