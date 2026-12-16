

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import chatBanner from "@/assets/chat-banner.webp";
import geminiBanner from "@/assets/gemini-banner.jpg";
import canvaBanner from "@/assets/canva-ai.png";

const offers = [
  { name: "ChatGPT Plus", image: chatBanner, to: "/services/$category/$sub", params: { category: "ai", sub: "chatgpt-plus" } },
  { name: "Gemini Pro", image: geminiBanner, to: "/services/$category/$sub", params: { category: "ai", sub: "gemini-pro" } },
  { name: "Canva AI", image: canvaBanner, to: "/services/$category/$sub", params: { category: "ai", sub: "canva-ai" } },
] as const;

export function AIOffersSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % offers.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const offer = offers[active];

  const previous = () =>
    setActive((current) => (current - 1 + offers.length) % offers.length);

  const next = () =>
    setActive((current) => (current + 1) % offers.length);

  return (
    <section className="px-3 pt-4 pb-2 sm:px-4 sm:pt-6" aria-label="AI exclusive offers">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
        <div className="relative aspect-[16/9] sm:aspect-[16/7] sm:min-h-64">
          <img
            key={offer.name}
            src={offer.image}
            alt={offer.name}
            className="absolute inset-0 h-full w-full object-contain sm:object-cover bg-black"
          />

          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/60 via-black/15 to-transparent sm:block" />

          <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8">
            <p className="mb-2 hidden text-xs font-bold uppercase tracking-[0.25em] text-white/80 sm:block">
              BEN AMOR EXCLUSIVE OFFERS
            </p>

            <h2 className="mb-4 hidden text-2xl font-bold text-white sm:block sm:text-4xl">
              {offer.name}
            </h2>

            <Link
              to={offer.to}
              params={offer.params}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-black shadow-lg transition hover:scale-105 sm:px-5 sm:py-3 sm:text-sm"
            >
              ORDER NOW <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            onClick={previous}
            aria-label="Previous offer"
            className="absolute right-14 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80 sm:left-3 sm:right-auto sm:top-1/2 sm:h-9 sm:w-9 sm:-translate-y-1/2"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next offer"
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80 sm:right-3 sm:top-1/2 sm:h-9 sm:w-9 sm:-translate-y-1/2"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 py-2.5 sm:py-3">
          {offers.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Go to ${item.name}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                active === index
                  ? "w-7 bg-primary"
                  : "w-2 bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
