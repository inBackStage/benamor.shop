// Single source of truth for categories, sub-sections and products.
// To add a real offer: append an entry to `products` below (see the Product type).
import type { Lang, Localized } from "@/lib/i18n";
import { operators } from "./offers";
import { gamePages, subscriptionPages } from "./product-pages";
import { site } from "./site";
import { formatTnd } from "@/lib/money";
export { formatTnd } from "@/lib/money";
import gtaStandardImage from "@/assets/gta-vi-playstation-standard.webp";
import gtaUltimateImage from "@/assets/gta-vi-ultimate-edition.webp";
import gtaXboxStandardImage from "@/assets/gta-vi-xbox-standard.webp";
import gtaXboxUltimateImage from "@/assets/gta-vi-xbox-ultimate.webp";

export type TaxonomyId = "games" | "topups" | "accounts" | "streaming" | "music" | "subscriptions" | "giftcards" | "software" | "ai" | "mobile";

export const taxonomy: { id: TaxonomyId; label: Localized }[] = [
  { id: "games", label: { fr: "Gaming", en: "Gaming" } },
  { id: "ai", label: { fr: "Outils IA", en: "AI Tools" } },
  { id: "subscriptions", label: { fr: "Abonnements", en: "Subscriptions" } },
  { id: "giftcards", label: { fr: "Cartes cadeaux", en: "Gift Cards" } },
  { id: "mobile", label: { fr: "Mobile", en: "Mobile" } },
];

export type IconName = "coins" | "fire" | "user" | "gem" | "tv" | "music" | "play" | "phone" | "gamepad" | "bot" | "store" | "code" | "package";

export type SubCategory = {
  id: string;
  name: Localized;
  description: Localized;
  icon: IconName;
  tags: TaxonomyId[];
  /** Optional page that already exists elsewhere (e.g. the operator plan selector). */
  externalPath?: "/offres";
};

export type Category = {
  id: string;
  name: Localized;
  tagline: Localized;
  icon: IconName;
  subs: SubCategory[];
};

export const categories: Category[] = [
  {
    id: "clash-royale", name: { fr: "Clash Royale", en: "Clash Royale" },
    tagline: { fr: "Recharge Clash Royale.", en: "Clash Royale top-up." }, icon: "gamepad",
    subs: [{ id: "topup", name: { fr: "Recharge Clash Royale", en: "Clash Royale Top-up" }, description: { fr: "Packs de recharge Clash Royale. Offres confirmées à venir.", en: "Clash Royale top-up packages. Confirmed offers coming soon." }, icon: "coins", tags: ["games", "topups"] }],
  },
    {
    id: "clash-of-clans", name: { fr: "Clash of Clans", en: "Clash of Clans" },
    tagline: { fr: "Recharge Clash of Clans.", en: "Clash of Clans top-up." }, icon: "gamepad",
    subs: [{ id: "topup", name: { fr: "Recharge Clash of Clans", en: "Clash of Clans Top-up" }, description: { fr: "Packs de gemmes Clash of Clans.", en: "Clash of Clans gem packages." }, icon: "coins", tags: ["games", "topups"] }],
  },
  {
    id: "blood-strike", name: { fr: "Blood Strike", en: "Blood Strike" },
    tagline: { fr: "Recharge Blood Strike.", en: "Blood Strike top-up." }, icon: "gamepad",
    subs: [{ id: "topup", name: { fr: "Recharge Blood Strike", en: "Blood Strike Top-up" }, description: { fr: "Packs d'or Blood Strike.", en: "Blood Strike Gold packages." }, icon: "coins", tags: ["games", "topups"] }],
  },
  {
    id: "brawl-stars", name: { fr: "Brawl Stars", en: "Brawl Stars" },
    tagline: { fr: "Recharge Brawl Stars.", en: "Brawl Stars top-up." }, icon: "gamepad",
    subs: [{ id: "topup", name: { fr: "Recharge Brawl Stars", en: "Brawl Stars Top-up" }, description: { fr: "Packs de gemmes et Brawl Pass.", en: "Gem packages and Brawl Pass." }, icon: "coins", tags: ["games", "topups"] }],
  },
  {
    id: "shadow-fight-4", name: { fr: "Shadow Fight 4: Arena", en: "Shadow Fight 4: Arena" },
    tagline: { fr: "Recharge Shadow Fight 4: Arena.", en: "Shadow Fight 4: Arena top-up." }, icon: "gamepad",
    subs: [{ id: "topup", name: { fr: "Recharge Shadow Fight 4: Arena", en: "Shadow Fight 4: Arena Top-up" }, description: { fr: "Packs de gemmes Shadow Fight 4: Arena. Offres confirmées à venir.", en: "Shadow Fight 4: Arena gem packages. Confirmed offers coming soon." }, icon: "coins", tags: ["games", "topups"] }],
  },
  {
    id: "gta-vi", name: { fr: "GTA VI", en: "GTA VI" },
    tagline: { fr: "Grand Theft Auto VI — éditions Standard et Ultimate.", en: "Grand Theft Auto VI — Standard and Ultimate editions." },
    icon: "gamepad",
    subs: [{ id: "editions", name: { fr: "Éditions GTA VI", en: "GTA VI Editions" }, description: { fr: "Standard Edition : 319.99 TND, disponible. Ultimate Edition : rupture de stock.", en: "Standard Edition: 319.99 TND, available. Ultimate Edition: out of stock." }, icon: "gamepad", tags: ["games"] }],
  },
  {
    id: "fortnite", name: { fr: "Fortnite", en: "Fortnite" },
    tagline: { fr: "Recharge Fortnite V-Bucks.", en: "Fortnite V-Bucks top-up." }, icon: "gamepad",
    subs: [
      { id: "v-bucks", name: { fr: "Recharge V-Bucks", en: "V-Bucks Top-up" }, description: { fr: "Packs V-Bucks Fortnite. Offres confirmées à venir.", en: "Fortnite V-Bucks packages. Confirmed offers coming soon." }, icon: "coins", tags: ["games", "topups"] },
      { id: "accounts", name: { fr: "Comptes Fortnite", en: "Fortnite Accounts" }, description: { fr: "Comptes Fortnite.", en: "Fortnite accounts." }, icon: "user", tags: ["games", "accounts"] },
    ],
  },
  {
    id: "efootball",
    name: { fr: "Recharge eFootball Coins", en: "eFootball Coins Top-up" },
    tagline: { fr: "Coins et comptes eFootball, livrés via WhatsApp.", en: "eFootball coins and accounts, delivered via WhatsApp." },
    icon: "coins",
    subs: [
      { id: "coins", name: { fr: "eFootball Coins", en: "eFootball Coins" }, description: { fr: "Packs de coins et offres de recharge.", en: "Coin packs and top-up offers." }, icon: "coins", tags: ["games", "topups"] },
      { id: "accounts", name: { fr: "Comptes eFootball", en: "eFootball Accounts" }, description: { fr: "Comptes eFootball à vendre.", en: "eFootball accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
    ],
  },
  {
    id: "free-fire",
    name: { fr: "Services Free Fire", en: "Free Fire Services" },
    tagline: { fr: "Diamants et comptes Free Fire.", en: "Free Fire diamonds and accounts." },
    icon: "fire",
    subs: [
      { id: "diamonds", name: { fr: "Diamants Free Fire", en: "Free Fire Diamonds" }, description: { fr: "Packs de diamants et offres de recharge.", en: "Diamond packs and top-up offers." }, icon: "gem", tags: ["games", "topups"] },
      { id: "accounts", name: { fr: "Comptes Free Fire", en: "Free Fire Accounts" }, description: { fr: "Comptes Free Fire à vendre.", en: "Free Fire accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
    ],
  },
  {
    id: "gaming",
    name: { fr: "Comptes & Services Gaming", en: "Gaming Accounts & Services" },
    tagline: { fr: "Comptes, Netflix, Spotify et YouTube Premium.", en: "Accounts, Netflix, Spotify and YouTube Premium." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes", en: "Accounts" }, description: { fr: "Comptes gaming et digitaux.", en: "Gaming and digital accounts." }, icon: "user", tags: ["games", "accounts"] },
      { id: "netflix", name: { fr: "Netflix", en: "Netflix" }, description: { fr: "Abonnements Netflix.", en: "Netflix subscriptions." }, icon: "tv", tags: ["streaming", "subscriptions"] },
      { id: "crunchyroll", name: { fr: "Crunchyroll", en: "Crunchyroll" }, description: { fr: "Abonnements Crunchyroll.", en: "Crunchyroll subscriptions." }, icon: "play", tags: ["streaming", "subscriptions"] },
      { id: "spotify", name: { fr: "Spotify", en: "Spotify" }, description: { fr: "Abonnements Spotify.", en: "Spotify subscriptions." }, icon: "music", tags: ["music", "subscriptions"] },
      { id: "youtube-premium", name: { fr: "YouTube Premium", en: "YouTube Premium" }, description: { fr: "Abonnements YouTube Premium.", en: "YouTube Premium subscriptions." }, icon: "play", tags: ["streaming", "subscriptions"] },
    ],
  },
  {
  id: "gift-cards",
  name: { fr: "Cartes cadeaux", en: "Gift Cards" },
  tagline: { fr: "Cartes cadeaux PlayStation.", en: "PlayStation gift cards." },
  icon: "package",
  subs: [
    {
      id: "playstation",
      name: { fr: "PlayStation", en: "PlayStation" },
      description: {
        fr: "Cartes cadeaux PlayStation — Région USA.",
        en: "PlayStation Gift Cards — USA Region.",
      },
      icon: "play",
      tags: ["giftcards"],
    },
  ],
},
  {
    id: "game-pass",
    name: { fr: "Game Pass", en: "Game Pass" },
    tagline: {
      fr: "Abonnements Xbox Game Pass.",
      en: "Xbox Game Pass subscriptions.",
    },
    icon: "gamepad",
    subs: [
      {
        id: "xbox",
        name: { fr: "Xbox Game Pass", en: "Xbox Game Pass" },
        description: {
          fr: "Abonnements Xbox Game Pass.",
          en: "Xbox Game Pass subscriptions.",
        },
        icon: "gamepad",
        tags: ["subscriptions"],
      },
      {
        id: "pc",
        name: { fr: "PC Xbox Game Pass", en: "PC Xbox Game Pass" },
        description: {
          fr: "Abonnements PC Xbox Game Pass.",
          en: "PC Xbox Game Pass subscriptions.",
        },
        icon: "gamepad",
        tags: ["subscriptions"],
      },
    ],
  },
  {
    id: "mobile",
    name: { fr: "Recharge Mobile", en: "Mobile Top-up" },
    tagline: { fr: "Forfaits internet Ooredoo, Tunisie Telecom et Orange.", en: "Ooredoo, Tunisie Telecom and Orange data plans." },
    icon: "phone",
    subs: [
      { id: "internet", name: { fr: "Forfaits internet", en: "Data plans" }, description: { fr: "Forfaits internet mobile par opérateur.", en: "Mobile data plans by operator." }, icon: "phone", tags: ["mobile"], externalPath: "/offres" },
    ],
  },
  {
    id: "valorant",
    name: { fr: "Valorant", en: "Valorant" },
    tagline: { fr: "Comptes, recharges et objets Valorant.", en: "Valorant accounts, top-ups and items." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes Valorant", en: "Valorant Accounts" }, description: { fr: "Comptes Valorant à vendre.", en: "Valorant accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
      { id: "topup", name: { fr: "Recharge Valorant", en: "Valorant Top-up" }, description: { fr: "Recharges et monnaie Valorant.", en: "Valorant top-ups and currency." }, icon: "coins", tags: ["games", "topups"] },
      { id: "items", name: { fr: "Objets Valorant", en: "Valorant Items" }, description: { fr: "Objets en jeu Valorant.", en: "Valorant in-game items." }, icon: "package", tags: ["games"] },
    ],
  },
  {
    id: "pubg",
    name: { fr: "PUBG", en: "PUBG" },
    tagline: { fr: "Comptes, recharges et objets PUBG.", en: "PUBG accounts, top-ups and items." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes PUBG", en: "PUBG Accounts" }, description: { fr: "Comptes PUBG à vendre.", en: "PUBG accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
      { id: "topup", name: { fr: "Recharge PUBG", en: "PUBG Top-up" }, description: { fr: "Recharges et monnaie PUBG.", en: "PUBG top-ups and currency." }, icon: "coins", tags: ["games", "topups"] },
      { id: "items", name: { fr: "Objets PUBG", en: "PUBG Items" }, description: { fr: "Objets en jeu PUBG.", en: "PUBG in-game items." }, icon: "package", tags: ["games"] },
    ],
  },
  {
    id: "ea-sports-fc",
    name: { fr: "EA SPORTS FC", en: "EA SPORTS FC" },
    tagline: { fr: "Comptes, recharges et objets EA SPORTS FC.", en: "EA SPORTS FC accounts, top-ups and items." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes EA SPORTS FC", en: "EA SPORTS FC Accounts" }, description: { fr: "Comptes EA SPORTS FC à vendre.", en: "EA SPORTS FC accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
      { id: "topup", name: { fr: "Recharge EA SPORTS FC", en: "EA SPORTS FC Top-up" }, description: { fr: "Recharges et monnaie EA SPORTS FC.", en: "EA SPORTS FC top-ups and currency." }, icon: "coins", tags: ["games", "topups"] },
      { id: "items", name: { fr: "Objets EA SPORTS FC", en: "EA SPORTS FC Items" }, description: { fr: "Objets en jeu EA SPORTS FC.", en: "EA SPORTS FC in-game items." }, icon: "package", tags: ["games"] },
    ],
  },
  {
    id: "call-of-duty",
    name: { fr: "Call of Duty", en: "Call of Duty" },
    tagline: { fr: "Comptes, recharges et objets Call of Duty.", en: "Call of Duty accounts, top-ups and items." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes Call of Duty", en: "Call of Duty Accounts" }, description: { fr: "Comptes Call of Duty à vendre.", en: "Call of Duty accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
      { id: "topup", name: { fr: "Recharge Call of Duty", en: "Call of Duty Top-up" }, description: { fr: "Recharges et monnaie Call of Duty.", en: "Call of Duty top-ups and currency." }, icon: "coins", tags: ["games", "topups"] },
      { id: "items", name: { fr: "Objets Call of Duty", en: "Call of Duty Items" }, description: { fr: "Objets en jeu Call of Duty.", en: "Call of Duty in-game items." }, icon: "package", tags: ["games"] },
    ],
  },
  {
    id: "roblox",
    name: { fr: "Roblox", en: "Roblox" },
    tagline: { fr: "Comptes, recharges et objets Roblox.", en: "Roblox accounts, top-ups and items." },
    icon: "gamepad",
    subs: [
      { id: "accounts", name: { fr: "Comptes Roblox", en: "Roblox Accounts" }, description: { fr: "Comptes Roblox à vendre.", en: "Roblox accounts for sale." }, icon: "user", tags: ["games", "accounts"] },
      { id: "topup", name: { fr: "Recharge Roblox", en: "Roblox Top-up" }, description: { fr: "Recharges et monnaie Roblox.", en: "Roblox top-ups and currency." }, icon: "coins", tags: ["games", "topups"] },
      { id: "items", name: { fr: "Objets Roblox", en: "Roblox Items" }, description: { fr: "Objets en jeu Roblox.", en: "Roblox in-game items." }, icon: "package", tags: ["games"] },
    ],
  },
  {
    id: "ai",
    name: { fr: "Outils IA", en: "AI Tools" },
    tagline: { fr: "ChatGPT Plus, Gemini Pro et Claude Pro.", en: "ChatGPT Plus, Gemini Pro and Claude Pro." },
    icon: "bot",
    subs: [
      { id: "chatgpt-plus", name: { fr: "ChatGPT Plus", en: "ChatGPT Plus" }, description: { fr: "Abonnements ChatGPT Plus.", en: "ChatGPT Plus subscriptions." }, icon: "bot", tags: ["ai"] },
      { id: "gemini-pro", name: { fr: "Gemini Pro", en: "Gemini Pro" }, description: { fr: "Abonnements Gemini Pro.", en: "Gemini Pro subscriptions." }, icon: "bot", tags: ["ai"] },
      { id: "canva-ai", name: { fr: "Canva AI", en: "Canva AI" }, description: { fr: "Canva AI — bientôt disponible.", en: "Canva AI — coming soon." }, icon: "bot", tags: ["ai"] },
      { id: "claude-pro", name: { fr: "Claude Pro", en: "Claude Pro" }, description: { fr: "Abonnements Claude Pro.", en: "Claude Pro subscriptions." }, icon: "bot", tags: ["ai"] },
    ],
  },
  {
    id: "marketplace",
    name: { fr: "Marketplace", en: "Marketplace" },
    tagline: { fr: "Produits digitaux divers.", en: "Various digital products." },
    icon: "store",
    subs: [{ id: "all", name: { fr: "Marketplace", en: "Marketplace" }, description: { fr: "Produits digitaux divers.", en: "Various digital products." }, icon: "store", tags: ["giftcards"] }],
  },
  {
    id: "software",
    name: { fr: "Logiciels", en: "Software" },
    tagline: { fr: "Licences et logiciels.", en: "Licenses and software." },
    icon: "code",
    subs: [{ id: "all", name: { fr: "Logiciels", en: "Software" }, description: { fr: "Licences et logiciels.", en: "Licenses and software." }, icon: "code", tags: ["software", "subscriptions"] }],
  },
];

export type Availability = "available" | "unavailable";

export type Product = {
  id: string;
  name: Localized;
  category: string; // Category.id
  sub: string; // SubCategory.id
  short?: Localized;
  description?: Localized;
  price?: number; // DT — leave undefined when not provided
  oldPrice?: number; // only with a genuine discount
  image?: string;
  availability: Availability;
  featured?: boolean;
  tags: TaxonomyId[];
  attributes?: Record<string, string>;
  /** Exact supplied package label. Never derive or convert quantities from this string. */
  package?: Localized;
  quantity?: string;
  bonusQuantity?: string;
};

// Real offers only. eFootball, Free Fire and Gaming offers will be added here once supplied.
const mobilePlans: Product[] = operators.flatMap((op) =>
  op.plans.map((p) => ({
    id: `mobile-${op.id}-${p.data.replace(/\W+/g, "")}`,
    name: { fr: `${op.name} ${p.data}`, en: `${op.name} ${p.data.replace("Go", "GB")}` },
    category: "mobile",
    sub: "internet",
    short: { fr: `Forfait internet mobile ${op.name}`, en: `${op.name} mobile data plan` },
    price: p.price,
    availability: "available" as const,
    tags: ["mobile" as const],
    attributes: { operator: op.name, data: p.data },
  })),
);

const fcPackages: [string, number][] = [
  ["100 coins", 4.99],  ["300 coins", 12.99], ["500 coins", 19.99], 
  ["1000 coins", 34.99], ["2000 coins", 69.99], ["3000 coins", 94.99], ["5000 coins", 149.99],["10000 coins", 284.99], ["15000 coins", 419.99],
];
const confirmedGamePackages: Record<string, [string, number][]> = {
  roblox: [["40 Robux", 2.99], ["80 Robux", 4.99], ["400 Robux", 19.99], ["800 Robux", 39.99], ["1200 Robux", 59.99], ["1700 Robux", 79.99], ["3150 Robux", 134.99]],
  efootball: fcPackages,
  "brawl-stars": [["30 Gems", 4.99], ["80 Gems", 11.99], ["170 Gems", 19.99], ["360 Gems", 39.99], ["950 Gems", 99.99], ["Brawl Pass", 19.99], ["Brawl Pass Plus", 29.99]],
  "free-fire": [["110 Diamonds", 4.99], ["210 Diamonds", 9.99], ["310 Diamonds", 13.99], ["550 Diamonds", 19.99], ["1040 Diamonds", 39.99], ["2040 Diamonds", 79.99], ["Weekly Membership", 9.99], ["Monthly Membership", 39.99]],
    "clash-of-clans": [["80 B", 2.99], ["500 B", 9.99], ["1200 B", 17.99], ["2500 B", 31.99], ["6500 B", 79.99], ["14000 B", 164.99]],
  "blood-strike": [["50", 2.99], ["100", 4.99], ["500", 21.99], ["1000", 39.99], ["2000", 79.99], ["5000", 199.99]],
};

const gameProducts: Product[] = Object.entries(confirmedGamePackages).flatMap(([category, packs]) => {
  const page = gamePages[category];
  if (!page?.rechargeSub) return [];
  return packs.map(([quantity, price]) => ({
    id: `${category}-${quantity.replace(/\W+/g, "-").toLowerCase()}`,
    name: { fr: `${page.title.fr} — ${quantity}`, en: `${page.title.en} — ${quantity}` },
    category, sub: page.rechargeSub ?? "topup", price, quantity,
    package: { fr: quantity, en: quantity }, ...(page.artwork ? { image: page.artwork } : {}),
    availability: "available", tags: ["games", "topups"],
  }));
});



const subscriptionProducts: Product[] = [
  { key: "ai/chatgpt-plus", price: 34.99 },
  { key: "ai/gemini-pro", price: 29.99, packageFr: "3 mois", packageEn: "3 months", quantity: "3 months", idSuffix: "3-months" },
  { key: "ai/claude-pro", price: 79.99 },
  { key: "ai/canva-ai", price: 9.99 },  
  { key: "gaming/netflix", price: 19.99 },
  { key: "gaming/crunchyroll", price: 59.99, packageFr: "3 mois", packageEn: "3 months", quantity: "3 months", idSuffix: "3-months" },
  { key: "gaming/spotify", price: 11.99 },
].flatMap(({ key, price, packageFr = "1 mois", packageEn = "1 month", quantity = "1 month", idSuffix = "1-month" }) => {
  const page = subscriptionPages[key];
  const [category, sub] = key.split("/");
  if (!page || !category || !sub) return [];
  return [{
    id: `${sub}-${idSuffix}`, category, sub,
    name: { fr: `${page.title.fr} — ${packageFr}`, en: `${page.title.en} — ${packageEn}` },
    package: { fr: packageFr, en: packageEn }, quantity, price,
    ...(page.banner ? { image: page.banner } : {}), availability: "available" as const,
    tags: getSub(category, sub)?.tags ?? [],
  }];
});

const editionProducts: Product[] = [
  { id: "gta-vi-standard", category: "gta-vi", sub: "editions", name: { fr: "GTA VI — Standard Edition", en: "GTA VI — Standard Edition" }, package: { fr: "Standard Edition", en: "Standard Edition" }, price: 319.99, availability: "available", image: gtaStandardImage, featured: true, tags: ["games"], attributes: { platform: "playstation" } },
  { id: "gta-vi-ultimate", category: "gta-vi", sub: "editions", name: { fr: "GTA VI — Ultimate Edition", en: "GTA VI — Ultimate Edition" }, package: { fr: "Ultimate Edition", en: "Ultimate Edition" }, availability: "unavailable", image: gtaUltimateImage, tags: ["games"], attributes: { platform: "playstation" } },
  { id: "gta-vi-xbox-standard", category: "gta-vi", sub: "editions", name: { fr: "GTA VI Xbox — Standard Edition", en: "GTA VI Xbox — Standard Edition" }, package: { fr: "Standard Edition", en: "Standard Edition" }, price: 299.99, availability: "available", image: gtaXboxStandardImage, tags: ["games"], attributes: { platform: "xbox" } },
  { id: "gta-vi-xbox-ultimate", category: "gta-vi", sub: "editions", name: { fr: "GTA VI Xbox — Ultimate Edition", en: "GTA VI Xbox — Ultimate Edition" }, package: { fr: "Ultimate Edition", en: "Ultimate Edition" }, price: 349.99, availability: "available", image: gtaXboxUltimateImage, tags: ["games"], attributes: { platform: "xbox" } },
];



const playstationGiftCardProducts: Product[] = [
  { id: "ps-gift-card-10-usd", category: "gift-cards", sub: "playstation", name: { fr: "Carte cadeau PlayStation 10 USD — USA", en: "PlayStation Gift Card 10 USD — USA" }, package: { fr: "10 USD — Région USA", en: "10 USD — USA Region" }, quantity: "10 USD", price: 39.99, availability: "available", tags: ["giftcards"], attributes: { region: "USA" } },
  { id: "ps-gift-card-25-usd", category: "gift-cards", sub: "playstation", name: { fr: "Carte cadeau PlayStation 25 USD — USA", en: "PlayStation Gift Card 25 USD — USA" }, package: { fr: "25 USD — Région USA", en: "25 USD — USA Region" }, quantity: "25 USD", price: 94.99, availability: "available", tags: ["giftcards"], attributes: { region: "USA" } },
  { id: "ps-gift-card-50-usd", category: "gift-cards", sub: "playstation", name: { fr: "Carte cadeau PlayStation 50 USD — USA", en: "PlayStation Gift Card 50 USD — USA" }, package: { fr: "50 USD — Région USA", en: "50 USD — USA Region" }, quantity: "50 USD", price: 189.99, availability: "available", tags: ["giftcards"], attributes: { region: "USA" } },
  { id: "ps-gift-card-75-usd", category: "gift-cards", sub: "playstation", name: { fr: "Carte cadeau PlayStation 75 USD — USA", en: "PlayStation Gift Card 75 USD — USA" }, package: { fr: "75 USD — Région USA", en: "75 USD — USA Region" }, quantity: "75 USD", price: 279.99, availability: "available", tags: ["giftcards"], attributes: { region: "USA" } },
  { id: "ps-gift-card-100-usd", category: "gift-cards", sub: "playstation", name: { fr: "Carte cadeau PlayStation 100 USD — USA", en: "PlayStation Gift Card 100 USD — USA" }, package: { fr: "100 USD — Région USA", en: "100 USD — USA Region" }, quantity: "100 USD", price: 369.99, availability: "available", tags: ["giftcards"], attributes: { region: "USA" } },
];
const gamePassProducts: Product[] = [
  // Xbox Game Pass
  {
    id: "xbox-game-pass-1-month",
    category: "game-pass",
    sub: "xbox",
    name: { fr: "Xbox Game Pass — 1 mois", en: "Xbox Game Pass — 1 Month" },
    package: { fr: "1 mois", en: "1 Month" },
    price: 49.99,
    availability: "available",
    tags: ["subscriptions"],
  },
  {
    id: "xbox-game-pass-3-months",
    category: "game-pass",
    sub: "xbox",
    name: { fr: "Xbox Game Pass — 3 mois", en: "Xbox Game Pass — 3 Months" },
    package: { fr: "3 mois", en: "3 Months" },
    price: 109.99,
    availability: "available",
    tags: ["subscriptions"],
  },
  {
    id: "xbox-game-pass-6-months",
    category: "game-pass",
    sub: "xbox",
    name: { fr: "Xbox Game Pass — 6 mois", en: "Xbox Game Pass — 6 Months" },
    package: { fr: "6 mois", en: "6 Months" },
    price: 169.99,
    availability: "available",
    tags: ["subscriptions"],
  },

  // PC Xbox Game Pass
  {
    id: "pc-xbox-game-pass-1-month",
    category: "game-pass",
    sub: "pc",
    name: { fr: "PC Xbox Game Pass — 1 mois", en: "PC Xbox Game Pass — 1 Month" },
    package: { fr: "1 mois", en: "1 Month" },
    price: 49.99,
    availability: "available",
    tags: ["subscriptions"],
  },
  {
    id: "pc-xbox-game-pass-3-months",
    category: "game-pass",
    sub: "pc",
    name: { fr: "PC Xbox Game Pass — 3 mois", en: "PC Xbox Game Pass — 3 Months" },
    package: { fr: "3 mois", en: "3 Months" },
    price: 99.99,
    availability: "available",
    tags: ["subscriptions"],
  },
  {
    id: "pc-xbox-game-pass-6-months",
    category: "game-pass",
    sub: "pc",
    name: { fr: "PC Xbox Game Pass — 6 mois", en: "PC Xbox Game Pass — 6 Months" },
    package: { fr: "6 mois", en: "6 Months" },
    price: 149.99,
    availability: "available",
    tags: ["subscriptions"],
  },
];

export const products: Product[] = [
  ...mobilePlans,
  ...gameProducts,  
  ...subscriptionProducts,
  ...editionProducts,
  ...playstationGiftCardProducts,
  ...gamePassProducts,
];
/** Availability and a confirmed price are both required for any purchase link. */
export function canPurchase(product: Product) {
  return product.availability === "available" && product.price != null;
}

/** WhatsApp is a handoff, not an order or payment confirmation. */
export function buildProductOrderMessage(p: Product) {
  const game = gamePages[p.category];
  const service = subscriptionPages[`${p.category}/${p.sub}`];
  const category = game?.title.fr ?? service?.title.fr ?? getCategory(p.category)?.name.fr ?? p.category;
  const label = p.package?.fr ?? p.name.fr;
  return `Bonjour ${site.brand} 👋\nJe souhaite commander : *${p.name.fr}*\nJeu / Service : ${category}\nPack : ${label}${p.quantity ? `\nQuantité : ${p.quantity}` : ""}${p.bonusQuantity ? `\nBonus : ${p.bonusQuantity}` : ""}${p.price != null ? `\nPrix total : ${formatTnd(p.price)}` : ""}`;
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}
export function getSub(catId: string, subId: string) {
  return getCategory(catId)?.subs.find((s) => s.id === subId);
}
export function productsFor(catId: string, subId?: string, list: Product[] = products) {
  return list.filter((p) => p.category === catId && (!subId || p.sub === subId));
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function matchesQuery(p: Product, q: string, lang: Lang) {
  const n = norm(q.trim());
  if (!n) return true;
  const cat = getCategory(p.category);
  const sub = getSub(p.category, p.sub);
  const hay = [p.name[lang], p.short?.[lang], p.description?.[lang], cat?.name[lang], sub?.name[lang], ...p.tags.map((t) => taxonomy.find((x) => x.id === t)?.label[lang])]
    .filter(Boolean)
    .join(" ");
  return norm(hay).includes(n);
}

/** Products matching the query AND any of the selected taxonomy tags (OR within categories). */
export function filterProducts(list: Product[], q: string, tags: TaxonomyId[], lang: Lang) {
  return list.filter((p) => matchesQuery(p, q, lang) && (tags.length === 0 || p.tags.some((t) => tags.includes(t))));
}

/** Browse existing Streaming pages without fabricating inventory or prices. */
export function streamingServicesFor(list: Product[], q: string, tags: TaxonomyId[], lang: Lang) {
  if (!tags.includes("streaming")) return [];
  const query = norm(q.trim());
  return categories.flatMap((category) => category.subs.flatMap((sub) => {
    const page = subscriptionPages[`${category.id}/${sub.id}`];
    if (!sub.tags.includes("streaming") || !page || list.some((p) => p.category === category.id && p.sub === sub.id)) return [];
    const matches = norm(`${sub.name[lang]} ${sub.description[lang]} Streaming`).includes(query);
    return matches ? [{ category: category.id, sub: sub.id, name: sub.name, banner: page.banner }] : [];
  }));
}

/** Dynamic counts per taxonomy for the current search results. */
export function taxonomyCounts(list: Product[], q: string, lang: Lang) {
  const base = list.filter((p) => matchesQuery(p, q, lang));
  return Object.fromEntries(taxonomy.map((t) => [t.id, base.filter((p) => p.tags.includes(t.id)).length])) as Record<TaxonomyId, number>;
}

export type LinkTarget =
  | { to: "/services/$category"; params: { category: string } }
  | { to: "/services/$category/$sub"; params: { category: string; sub: string } }
  | { to: "/offres" };

export function subLink(catId: string, sub: SubCategory): LinkTarget {
  return sub.externalPath ? { to: sub.externalPath } : { to: "/services/$category/$sub", params: { category: catId, sub: sub.id } };
}

export type SearchResult = { id: string; kind: "category" | "sub" | "product"; title: string; subtitle: string; link: LinkTarget };

export function searchCatalog(q: string, lang: Lang, limit = 8): SearchResult[] {
  const n = norm(q.trim());
  if (!n) return [];
  const out: SearchResult[] = [];
  for (const c of categories) {
    if (norm(`${c.name[lang]} ${c.tagline[lang]}`).includes(n)) out.push({ id: `c-${c.id}`, kind: "category", title: c.name[lang], subtitle: c.tagline[lang], link: { to: "/services/$category", params: { category: c.id } } });
    for (const s of c.subs) {
      if (norm(`${s.name[lang]} ${s.description[lang]} ${c.name[lang]}`).includes(n)) out.push({ id: `s-${c.id}-${s.id}`, kind: "sub", title: s.name[lang], subtitle: c.name[lang], link: subLink(c.id, s) });
    }
  }
  for (const p of products) {
    if (matchesQuery(p, q, lang)) {
      const c = getCategory(p.category);
      const s = getSub(p.category, p.sub);
      if (!c || !s) continue;
      out.push({ id: `p-${p.id}`, kind: "product", title: p.name[lang], subtitle: `${s.name[lang]}${p.price != null ? ` · ${formatTnd(p.price)}` : ""}`, link: subLink(c.id, s) });
    }
  }
  return out.slice(0, limit);
}
