import { site, whatsappLink } from "@/config/site";
import { useI18n } from "@/lib/i18n";
import { Logo, PaymentBadges, WhatsAppIcon, FacebookIcon } from "./brand";

export function SiteFooter() {
  const { t } = useI18n();
  const waMsg = `Bonjour ${site.brand} 👋`;
  return (
    <footer className="border-t border-border/60 px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div><Logo /></div>
        <div>
          <p className="mb-3 font-display text-sm font-bold uppercase">{t("payments.title")}</p>
          <PaymentBadges />
        </div>
        <div>
          <p className="mb-3 font-display text-sm font-bold uppercase">{t("footer.follow")}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-border hover:border-whatsapp hover:text-whatsapp"><WhatsAppIcon className="h-5 w-5" /></a>
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-border hover:border-primary hover:text-primary-glow"><FacebookIcon className="h-5 w-5" /></a>
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground underline-offset-4 hover:text-primary-glow hover:underline">{site.facebookHandle}</a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs leading-relaxed text-muted-foreground">
        © {new Date().getFullYear()} {site.brand}. {t("footer.disclaimer")}
      </p>
    </footer>
  );
}
