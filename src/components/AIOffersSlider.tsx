
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import netflixSlider from "@/assets/slider-netflix.webp";
import claudeSlider from "@/assets/slider-claude.webp";
import chatgptSlider from "@/assets/slider-chatgpt.webp";
import canvaSlider from "@/assets/slider-canva.webp";
import geminiSlider from "@/assets/slider-gemini.webp";

const offers = [
  {
    name: "Netflix Premium 4K",
    image: netflixSlider,
    to: "/services/$category/$sub",
    params: { category: "gaming", sub: "netflix" },
  },
  {
    name: "Claude Pro",
    image: claudeSlider,
    to: "/services/$category/$sub",
    params: { category: "ai", sub: "claude-pro" },
  },
  {
    name: "ChatGPT Plus",
    image: chatgptSlider,
    to: "/services/$category/$sub",
    params: { category: "ai", sub: "chatgpt-plus" },
  },
  {
    name: "Canva Pro",
    image: canvaSlider,
    to: "/services/$category/$sub",
    params: { category: "ai", sub: "canva-ai" },
  },
  {
    name: "Gemini Pro",
    image: geminiSlider,
    to: "/services/$category/$sub",
    params: { category: "ai", sub: "gemini-pro" },
  },
] as const;

export function AIOffersSlider() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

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

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    const deltaY = event.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) next();
      else previous();
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <section className="px-3 pt-4 pb-2 sm:px-4 sm:pt-6" aria-label="Exclusive offers">
      <div className="relative mx-auto max-w-6xl lg:max-w-[1100px] overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
        <div
          className="relative aspect-[16/9] sm:aspect-[16/7] sm:min-h-64 lg:aspect-[16/7] lg:min-h-0 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            key={offer.name}
            src={offer.image}
            alt={offer.name}
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-contain sm:object-cover lg:object-cover bg-black"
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
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-black shadow-lg transition hover:scale-105 sm:px-5 sm:py-3 sm:text-sm"
            >
              ORDER NOW <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            onClick={previous}
            aria-label="Previous offer"
            className="hidden sm:grid absolute left-3 top-1/2 h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next offer"
            className="hidden sm:grid absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
          >
            <ChevronRight size={19} />
          </button>
        </div>
        <div className="flex justify-center py-3 sm:hidden">
          <Link
            to={offer.to}
            params={offer.params}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black shadow-lg"
          >
            ORDER NOW <ArrowUpRight size={16} />
          </Link>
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
