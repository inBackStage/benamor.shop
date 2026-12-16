import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";

type Review = { id: string; name: string; comment: string; rating: number; created_at: string };

const schema = z.object({
  name: z.string().trim().min(1).max(60),
  comment: z.string().trim().min(3).max(600),
  rating: z.number().int().min(1).max(5),
});

function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => {
        const icon = <Star className={`h-5 w-5 ${n <= value ? "fill-primary-glow text-primary-glow" : "text-muted-foreground"}`} />;
        return onChange ? (
          <button key={n} type="button" aria-label={`${n}/5`} aria-pressed={n === value} onClick={() => onChange(n)} className="transition hover:scale-110">{icon}</button>
        ) : <span key={n}>{icon}</span>;
      })}
    </div>
  );
}

export function ReviewsSection() {
  const { l } = useI18n();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");

  const load = () =>
    supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(30).then(({ data }) => setReviews(data ?? []));
  useEffect(() => { load(); }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, comment, rating });
    if (!parsed.success) return setStatus("error");
    setStatus("sending");
    const { error } = await supabase.from("reviews").insert(parsed.data);
    if (error) return setStatus("error");
    setName(""); setComment(""); setRating(0); setStatus("done");
    load();
  };

  const input = "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary";
  return (
    <section id="avis" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center font-display text-3xl font-bold sm:text-5xl">{l({ fr: "Avis clients", en: "Customer reviews" })}</h2>
        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
          <form onSubmit={submit} className="space-y-3 rounded-2xl border border-primary/40 bg-card p-5">
            <input className={input} value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder={l({ fr: "Ton nom", en: "Your name" })} aria-label={l({ fr: "Nom", en: "Name" })} />
            <Stars value={rating} onChange={setRating} />
            <textarea className={`${input} min-h-28`} value={comment} maxLength={600} onChange={(e) => setComment(e.target.value)} placeholder={l({ fr: "Ton avis…", en: "Your review…" })} aria-label={l({ fr: "Avis", en: "Review" })} />
            <button disabled={status === "sending"} className="w-full rounded-xl bg-gradient-brand px-6 py-3 font-display text-sm font-bold uppercase text-primary-foreground shadow-glow disabled:opacity-60">
              {l({ fr: "Publier mon avis", en: "Post my review" })}
            </button>
            {status === "error" && <p className="text-sm text-destructive">{l({ fr: "Ajoute ton nom, une note et un avis (3 caractères min).", en: "Add your name, a rating and a review (3+ characters)." })}</p>}
            {status === "done" && <p className="text-sm text-primary-glow">{l({ fr: "Merci pour ton avis !", en: "Thanks for your review!" })}</p>}
          </form>
          <div className="max-h-[28rem] space-y-3 overflow-y-auto">
            {reviews.length === 0 ? (
              <p className="rounded-2xl border border-border bg-card/60 p-6 text-center text-muted-foreground">{l({ fr: "Aucun avis pour le moment. Sois le premier !", en: "No reviews yet. Be the first!" })}</p>
            ) : reviews.map((r) => (
              <article key={r.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display font-bold">{r.name}</p>
                  <Stars value={r.rating} />
                </div>
                <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{r.comment}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
