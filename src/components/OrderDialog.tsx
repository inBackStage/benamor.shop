import { useEffect, useRef, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { services, site, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./brand";

export function buildOrderMessage(serviceTitle: string, name: string, details: string) {
  let msg = `Bonjour ${site.brand} 👋\nJe souhaite commander : *${serviceTitle}*`;
  if (name.trim()) msg += `\nNom : ${name.trim()}`;
  if (details.trim()) msg += `\nDétails : ${details.trim()}`;
  return msg;
}

export function OrderDialog({ open, serviceId, onClose }: { open: boolean; serviceId: string; onClose: () => void }) {
  const [sid, setSid] = useState(serviceId);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => setSid(serviceId), [serviceId]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (open) setLoading(false);
  }, [open]);

  const service = services.find((s) => s.id === sid) ?? services[0]!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.open(whatsappLink(buildOrderMessage(service.title, name, details)), "_blank", "noopener");
    setTimeout(() => { setLoading(false); onClose(); }, 900);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="order-title"
      className="m-auto w-[min(94vw,30rem)] rounded-2xl border border-primary/40 bg-card p-0 text-card-foreground shadow-glow backdrop:bg-background/80 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={submit} className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="order-title" className="font-display text-2xl font-bold">Commander via WhatsApp</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="rounded-full p-1 text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Service</span>
          <select value={sid} onChange={(e) => setSid(e.target.value)} className="w-full rounded-lg border border-input bg-secondary px-3 py-2.5">
            {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          </select>
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Votre nom <span className="text-muted-foreground">(optionnel)</span></span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="w-full rounded-lg border border-input bg-secondary px-3 py-2.5" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold">Détails <span className="text-muted-foreground">(optionnel)</span></span>
          <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={400} rows={3} placeholder={service.detailsHint} className="w-full resize-none rounded-lg border border-input bg-secondary px-3 py-2.5 placeholder:text-muted-foreground/70" />
        </label>
        <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 font-display font-bold uppercase tracking-wide text-background transition hover:brightness-110 disabled:opacity-70">
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <WhatsAppIcon className="h-5 w-5" />}
          {loading ? "Ouverture de WhatsApp…" : "Envoyer sur WhatsApp"}
        </button>
        <p className="text-center text-xs text-muted-foreground">Le message est préparé ; vous le validez dans WhatsApp. Aucun paiement en ligne.</p>
      </form>
    </dialog>
  );
}
