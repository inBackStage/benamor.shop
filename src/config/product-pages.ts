import xboxBanner from "@/assets/xbox-logo.jpg";
import playstationGiftCardsBanner from "@/assets/playstation-giftcards-banner.webp";
import playstationGiftCardsArtwork from "@/assets/playstation-giftcards-artwork.webp";
import bloodStrikeBanner from "@/assets/blood-strike-banner.jpeg";
import bloodStrikeGold from "@/assets/blood-strike-gold.png";
import clashOfClansBanner from "@/assets/clash-of-clans-banner.webp";
import clashOfClansGems from "@/assets/clash-of-clans-gems.png";
import freeFireCurrency from "@/assets/free-fire-diamonds.png";
import codBanner from "@/assets/call-of-duty-banner.webp";
import codCurrency from "@/assets/cod-cp-cutout.png";
import pubgBanner from "@/assets/pubg-banner.jpg";
import pubgCurrency from "@/assets/pubg-uc-cutout.png";
import robloxBanner from "@/assets/roblox-banner.jpeg";
import valorantBanner from "@/assets/valorant-banner.webp";
import fcBanner from "@/assets/ea-sports-fc-banner.jpeg";
import fcCurrency from "@/assets/ea-fc-points-cutout.png";
import freeFireBanner from "@/assets/free-fire-banner.jpg";
import spotifyBanner from "@/assets/spotify-banner.png";
import efootballBanner from "@/assets/efootball-cover.jpg";
import efootballCurrency from "@/assets/efootball-coins-cutout.png";
import valorantCurrency from "@/assets/valorant-vp-cutout.png";
import robloxCurrency from "@/assets/roblox-robux-cutout.png";
import chatBanner from "@/assets/chat-banner.webp";
import geminiBanner from "@/assets/gemini-banner.jpg";
import netflixBanner from "@/assets/netflix-banner.webp";
import crunchyrollBanner from "@/assets/crunchyroll-banner.webp";
import youtubeBanner from "@/assets/youtube-premium-banner.png";
import fortniteBanner from "@/assets/fortnite_banner.jpg";
import fortniteCurrency from "@/assets/fortnite-vbucks-cutout.png";
import gtaBanner from "@/assets/gta_banner.avif";
import type { Localized } from "@/lib/i18n";
import clashBanner from "@/assets/clash_royale_banner.webp";
import clashCurrency from "@/assets/clash_royale_coins.png";
import brawlBanner from "@/assets/brawl_stars_banner.jpeg";
import shadowBanner from "@/assets/shadow-fight-4-arena.jpg";
import shadowGems from "@/assets/shadow-fight-gems.webp";
import canvaBanner from "@/assets/canva-ai.png";
import claudeBanner from "@/assets/claude-pro-banner.webp";
import brawlCurrency from "@/assets/brawl_stars_coins.png";
export type ProductPage = {
  title: Localized;
  currency: string;
  theme: "cod" | "pubg" | "roblox" | "valorant" | "fc" | "freefire" | "chat" | "gemini" | "spotify" | "netflix" | "youtube" | "fortnite" | "gta" | "clash" | "brawl" | "shadowfight" | "canva"| "bloodstrike" | "clashofclans" | "playstation";
  banner?: string;
  artwork?: string;
  previewArtwork?: boolean;
  rechargeSub?: string;
  kind?: "editions" | "giftcards" | "gamepass";
};

// Original uploaded filenames are preserved. Missing artwork is intentionally undefined.
export const gamePages: Record<string, ProductPage> = {
  "clash-royale": { title: { fr: "Clash Royale", en: "Clash Royale" }, currency: "Gold", theme: "clash", banner: clashBanner, artwork: clashCurrency, rechargeSub: "topup", previewArtwork: true },
  "clash-of-clans": { title: { fr: "Clash of Clans", en: "Clash of Clans" }, currency: "Gems", theme: "clashofclans", banner: clashOfClansBanner, artwork: clashOfClansGems, rechargeSub: "topup", previewArtwork: true },
"blood-strike": { title: { fr: "Blood Strike", en: "Blood Strike" }, currency: "Gold", theme: "bloodstrike", banner: bloodStrikeBanner, artwork: bloodStrikeGold, rechargeSub: "topup", previewArtwork: true },
  "brawl-stars": { title: { fr: "Brawl Stars", en: "Brawl Stars" }, currency: "Gems", theme: "brawl", banner: brawlBanner, artwork: brawlCurrency, rechargeSub: "topup", previewArtwork: true },
  "shadow-fight-4": { title: { fr: "Shadow Fighters", en: "Shadow Fighters" }, currency: "Gems", theme: "shadowfight", banner: shadowBanner, artwork: shadowGems, rechargeSub: "topup", previewArtwork: true },
  "call-of-duty": { title: { fr: "Call of Duty", en: "Call of Duty" }, currency: "CP", theme: "cod", banner: codBanner, artwork: codCurrency, rechargeSub: "topup", previewArtwork: true },
  pubg: { title: { fr: "PUBG", en: "PUBG" }, currency: "UC", theme: "pubg", banner: pubgBanner, artwork: pubgCurrency, rechargeSub: "topup", previewArtwork: true },
  roblox: { title: { fr: "Roblox", en: "Roblox" }, currency: "Robux", theme: "roblox", banner: robloxBanner, artwork: robloxCurrency, rechargeSub: "topup" },
  valorant: { title: { fr: "Valorant", en: "Valorant" }, currency: "VP", theme: "valorant", banner: valorantBanner, artwork: valorantCurrency, rechargeSub: "topup", previewArtwork: true },
  "ea-sports-fc": { title: { fr: "EA SPORTS FC", en: "EA SPORTS FC" }, currency: "FC Points", theme: "fc", banner: fcBanner, artwork: fcCurrency, rechargeSub: "topup", previewArtwork: true },
  efootball: { title: { fr: "eFootball", en: "eFootball" }, currency: "Coins", theme: "fc", banner: efootballBanner, artwork: efootballCurrency, rechargeSub: "coins" },
"free-fire": { title: { fr: "Free Fire", en: "Free Fire" }, currency: "Diamonds", theme: "freefire", banner: freeFireBanner, artwork: freeFireCurrency, rechargeSub: "diamonds" },  fortnite: { title: { fr: "Fortnite", en: "Fortnite" }, currency: "V-Bucks", theme: "fortnite", banner: fortniteBanner, artwork: fortniteCurrency, rechargeSub: "v-bucks" },
};

export const editionPages: Record<string, ProductPage> = {
  "gta-vi/editions": { title: { fr: "GTA VI", en: "GTA VI" }, currency: "", theme: "gta", banner: gtaBanner, kind: "editions" },
};

export const subscriptionPages: Record<string, ProductPage> = {
  "ai/chatgpt-plus": { title: { fr: "ChatGPT Plus", en: "ChatGPT Plus" }, currency: "", theme: "chat", banner: chatBanner },
  "ai/gemini-pro": { title: { fr: "Gemini Pro", en: "Gemini Pro" }, currency: "", theme: "gemini", banner: geminiBanner },
  "ai/canva-ai": { title: { fr: "Canva AI", en: "Canva AI" }, currency: "", theme: "canva", banner: canvaBanner },
  "ai/claude-pro": { title: { fr: "Claude Pro", en: "Claude Pro" }, currency: "", theme: "chat", banner: claudeBanner },  
  "gaming/spotify": { title: { fr: "Spotify", en: "Spotify" }, currency: "", theme: "spotify", banner: spotifyBanner },
  "gaming/netflix": { title: { fr: "Netflix Premium 4K", en: "Netflix Premium 4K" }, currency: "", theme: "netflix", banner: netflixBanner },
  "gaming/crunchyroll": { title: { fr: "Crunchyroll Premium", en: "Crunchyroll Premium" }, currency: "", theme: "netflix", banner: crunchyrollBanner },
  "gaming/youtube-premium": { title: { fr: "YouTube Premium", en: "YouTube Premium" }, currency: "", theme: "youtube", banner: youtubeBanner },
  "gift-cards/playstation": {
    title: { fr: "Cartes cadeaux PlayStation", en: "PlayStation Gift Cards" },
    currency: "USD · USA Region",
    theme: "playstation",
    banner: playstationGiftCardsBanner,
    artwork: playstationGiftCardsArtwork,
    kind: "giftcards",
  },
  "game-pass/xbox": {
    title: { fr: "Xbox Game Pass", en: "Xbox Game Pass" },
    currency: "",
    theme: "playstation",
    banner: xboxBanner,
    kind: "gamepass",
  },
  "game-pass/pc": {
    title: { fr: "PC Xbox Game Pass", en: "PC Xbox Game Pass" },
    currency: "",
    theme: "playstation",
    banner: xboxBanner,
    kind: "gamepass",
  },
};

export function getProductPage(category: string, sub: string): ProductPage | undefined {
  const game = gamePages[category];
  if (game && (sub === game.rechargeSub || sub === "accounts")) return game;
  return editionPages[`${category}/${sub}`] ?? subscriptionPages[`${category}/${sub}`];
}