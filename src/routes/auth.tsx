import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";
import { useUser, signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Connexion — BEN AMOR" },
      { name: "description", content: "Connectez-vous à BEN AMOR avec Google ou votre numéro de téléphone." },
      { property: "og:title", content: "Connexion — BEN AMOR" },
      { property: "og:description", content: "Connexion et inscription BEN AMOR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const phoneSchema = z.string().trim().regex(/^\+[1-9]\d{7,14}$/);

function AuthPage() {
  const { t } = useI18n();
  const user = useUser();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState<"" | "google" | "sms" | "verify">("");
  const [error, setError] = useState("");

  async function google() {
    setError(""); setBusy("google");
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    setBusy("");
    if (r.error) return setError(r.error.message ?? String(r.error));
    if (!r.redirected) navigate({ to: "/" });
  }

  async function sendCode(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (!phoneSchema.safeParse(phone).success) return setError(t("auth.phoneInvalid"));
    setBusy("sms");
    const { error } = await supabase.auth.signInWithOtp({ phone: phone.trim() });
    setBusy("");
    if (error) return setError(/provider|sms|phone/i.test(error.message) ? t("auth.smsUnavailable") : error.message);
    setSent(true);
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault(); setError(""); setBusy("verify");
    const { error } = await supabase.auth.verifyOtp({ phone: phone.trim(), token: code.trim(), type: "sms" });
    setBusy("");
    if (error) return setError(error.message);
    navigate({ to: "/" });
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-8 font-display text-3xl font-bold">{t("auth.title")}</h1>
      {user ? (
        <div className="space-y-4 rounded-xl border border-border p-6">
          <p>{t("auth.signedIn")}: <strong>{user.email ?? user.phone}</strong></p>
          <Button variant="outline" onClick={() => signOut()}>{t("auth.logout")}</Button>
        </div>
      ) : (
        <div className="space-y-6 rounded-xl border border-border p-6">
          <Button className="w-full" onClick={google} disabled={!!busy}>
            {busy === "google" && <Loader2 className="animate-spin" />}{t("auth.google")}
          </Button>
          <p className="text-center text-xs uppercase text-muted-foreground">{t("auth.or")}</p>
          {!sent ? (
            <form onSubmit={sendCode} className="space-y-3">
              <label className="text-sm font-semibold" htmlFor="phone">{t("auth.phone")}</label>
              <Input id="phone" type="tel" inputMode="tel" placeholder="+21612345678" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={16} />
              <Button type="submit" variant="outline" className="w-full" disabled={!!busy}>
                {busy === "sms" && <Loader2 className="animate-spin" />}{t("auth.sendCode")}
              </Button>
            </form>
          ) : (
            <form onSubmit={verify} className="space-y-3">
              <label className="text-sm font-semibold" htmlFor="code">{t("auth.code")}</label>
              <Input id="code" inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} maxLength={8} />
              <Button type="submit" className="w-full" disabled={!!busy || code.length < 6}>
                {busy === "verify" && <Loader2 className="animate-spin" />}{t("auth.verify")}
              </Button>
            </form>
          )}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
      )}
    </main>
  );
}
