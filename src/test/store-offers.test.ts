import { describe, expect, it } from "vitest";
import { buildProductOrderMessage, filterProducts, formatTnd, getSub, products, productsFor, streamingServicesFor, taxonomy } from "@/config/catalog";
import { resolveOperatorId, sidebarOperators } from "@/config/offers";
import { gamePages, getProductPage } from "@/config/product-pages";
import { site, whatsappLink } from "@/config/site";

const offers = (category: string, sub: string) => productsFor(category, sub).map((p) => [p.quantity, p.price]);
const fc = [["140", 5], ["210", 10], ["310", 15], ["550", 22], ["750", 29.99], ["1040 B", 37], ["2000 B", 70], ["3000 B", 100], ["5700 B", 160], ["12800 B", 320]];

describe("Confirmed store offers", () => {
  it.each(["fortnite", "pubg", "valorant", "call-of-duty", "shadow-fight-4", "ea-sports-fc"])("keeps %s Coming Soon with no offers or prices", (category) => {
    expect(productsFor(category)).toEqual([]);
  });
  it("preserves all seven Roblox prices", () => {
    expect(offers("roblox", "topup")).toEqual([["40 Robux", 3], ["80 Robux", 5], ["400 Robux", 22], ["800 Robux", 40], ["1200 Robux", 60], ["1700 Robux", 80], ["3150 Robux", 130]]);
  });
  it("offers the seven exact Brawl Stars packages", () => {
    expect(offers("brawl-stars", "topup")).toEqual([["30 Gems", 5], ["80 Gems", 12], ["170 Gems", 20], ["360 Gems", 40], ["950 Gems", 99.99], ["Brawl Pass", 25], ["Brawl Pass Plus", 30]]);
  });
  it("offers the eight exact Free Fire packages", () => {
    expect(offers("free-fire", "diamonds")).toEqual([["110 Diamonds", 5], ["210 Diamonds", 10], ["310 Diamonds", 14], ["550 Diamonds", 22], ["1040 Diamonds", 40], ["2040 Diamonds", 80], ["Weekly Membership", 10], ["Monthly Membership", 45]]);
  });
  it("preserves the same supplied eFootball quantities and prices", () => {
    expect(offers("efootball", "coins")).toEqual(fc);
  });
  it("offers only one month of ChatGPT Plus at 35 TND", () => {
    expect(offers("ai", "chatgpt-plus")).toEqual([["1 month", 35]]);
    const product = productsFor("ai", "chatgpt-plus")[0];
    if (!product) throw new Error("Missing ChatGPT Plus offer");
    expect(product.name.en).toBe("ChatGPT Plus — 1 month");
    expect(buildProductOrderMessage(product)).toContain("Prix total : 35 TND");
  });
  it("offers only one month of Gemini Pro at 30 TND", () => {
    expect(offers("ai", "gemini-pro")).toEqual([["1 month", 30]]);
    const product = productsFor("ai", "gemini-pro")[0];
    if (!product) throw new Error("Missing Gemini Pro offer");
    expect(product.name.en).toBe("Gemini Pro — 1 month");
    expect(buildProductOrderMessage(product)).toContain("Prix total : 30 TND");
  });
  it("offers only one month of Netflix Premium 4K at 20 TND", () => {
    expect(offers("gaming", "netflix")).toEqual([["1 month", 20]]);
    const product = productsFor("gaming", "netflix")[0];
    if (!product) throw new Error("Missing Netflix offer");
    expect(product.name.en).toBe("Netflix Premium 4K — 1 month");
    expect(buildProductOrderMessage(product)).toContain("Prix total : 20 TND");
  });
  it("offers only one month of Spotify at 12 TND", () => {
    expect(offers("gaming", "spotify")).toEqual([["1 month", 12]]);
  });
  it("places Spotify in Music and Digital Subscriptions, but not Streaming", () => {
    expect(taxonomy.find((tag) => tag.id === "music")?.label).toEqual({ fr: "Musique", en: "Music" });
    expect(getSub("gaming", "spotify")?.tags).toEqual(["music", "subscriptions"]);
    expect(filterProducts(products, "", ["music"], "fr").map((p) => p.id)).toEqual(["spotify-1-month"]);
    expect(filterProducts(products, "", ["subscriptions"], "en").map((p) => p.id)).toContain("spotify-1-month");
    expect(filterProducts(products, "", ["streaming"], "fr").map((p) => p.id)).not.toContain("spotify-1-month");
  });
  it("keeps Netflix and YouTube Premium categorized as Streaming", () => {
    expect(getSub("gaming", "netflix")?.tags).toEqual(["streaming", "subscriptions"]);
    expect(getSub("gaming", "youtube-premium")?.tags).toEqual(["streaming", "subscriptions"]);
  });
  it("browses only unpriced streaming services separately from confirmed Netflix offers", () => {
    expect(streamingServicesFor(products, "", ["streaming"], "fr").map((service) => [service.category, service.sub])).toEqual([
      ["gaming", "youtube-premium"],
    ]);
    expect(offers("gaming", "netflix")).toEqual([["1 month", 20]]);
    expect(productsFor("gaming", "youtube-premium")).toEqual([]);
    expect(streamingServicesFor(products, "Spotify", ["streaming"], "en")).toEqual([]);
    expect(streamingServicesFor(products, "Netflix", ["streaming"], "en")).toEqual([]);
    expect(streamingServicesFor(products, "", ["music"], "fr")).toEqual([]);
  });
  it("Forfaits contains exactly Tunisie Telecom, Ooredoo and Orange in order", () => {
    expect(sidebarOperators.map((op) => [op.id, op.name])).toEqual([
      ["tt", "Tunisie Telecom"], ["ooredoo", "Ooredoo"], ["orange", "Orange"],
    ]);
  });
  it("opens only existing operator packages from a validated link", () => {
    expect(["tt", "ooredoo", "orange"].map(resolveOperatorId)).toEqual(["tt", "ooredoo", "orange"]);
    expect(resolveOperatorId("unknown")).toBeUndefined();
    expect(resolveOperatorId(["orange"])).toBeUndefined();
  });
  it("does not invent account listings or bonuses", () => {
    expect(products.filter((p) => p.sub === "accounts")).toEqual([]);
    expect(products.filter((p) => p.bonusQuantity != null)).toEqual([]);
  });
  it("shares each game's banner between Recharge and Accounts", () => {
    for (const [category, game] of Object.entries(gamePages)) {
      expect(game.banner).toBeTruthy();
      expect(getProductPage(category, "accounts")?.banner).toBe(game.banner);
      expect(getProductPage(category, game.rechargeSub ?? "topup")?.banner).toBe(game.banner);
    }
  });
  it("uses approved same-game transparent cut-outs, never COD for another game", () => {
    expect(gamePages["call-of-duty"]?.artwork).toMatch(/cod-cp-cutout\.png$/);
    expect(gamePages["pubg"]?.artwork).toMatch(/pubg-uc-cutout\.png$/);
    expect(gamePages["ea-sports-fc"]?.artwork).toMatch(/ea-fc-points-cutout\.png$/);
    for (const [id, game] of Object.entries(gamePages)) {
      if (id !== "call-of-duty") expect(`${game.artwork} ${game.banner}`).not.toContain("call-of-duty");
      if (id !== "call-of-duty") expect(`${game.artwork}`).not.toContain("cod-cp");
      for (const p of productsFor(id, game.rechargeSub)) expect(p.image).toBe(game.artwork);
    }
  });
  it("uses the supplied eFootball banner on recharge and accounts, not EA SPORTS FC", () => {
    expect(getProductPage("efootball", "coins")?.banner).toMatch(/\/efootball-cover\.jpg$/);
    expect(getProductPage("efootball", "accounts")?.banner).toBe(gamePages["efootball"]?.banner);
    expect(gamePages["efootball"]?.banner).not.toBe(gamePages["ea-sports-fc"]?.banner);
  });
  it("uses the supplied eFootball Coins artwork on every eFootball offer", () => {
    expect(gamePages["efootball"]?.artwork).toMatch(/efootball-coins-cutout\.png$/);
    expect(productsFor("efootball", "coins").map((p) => p.image)).toEqual(Array(10).fill(gamePages["efootball"]?.artwork));
    expect(gamePages["efootball"]?.artwork).not.toBe(gamePages["ea-sports-fc"]?.artwork);
  });
  it("uses the supplied Valorant VP artwork without renaming it", () => {
    expect(gamePages["valorant"]?.artwork).toMatch(/valorant-vp-cutout\.png$/);
  });
  it("uses the supplied Roblox Robux artwork without renaming it", () => {
    expect(gamePages["roblox"]?.artwork).toMatch(/roblox-robux-cutout\.png$/);
  });
  it("uses the supplied Chat banner on the service and its offer", () => {
    expect(getProductPage("ai", "chatgpt-plus")?.banner).toMatch(/\/chat-banner\.webp$/);
    expect(productsFor("ai", "chatgpt-plus")[0]?.image).toBe(getProductPage("ai", "chatgpt-plus")?.banner);
  });
  it("uses the supplied Gemini banner on the service and its offer", () => {
    expect(getProductPage("ai", "gemini-pro")?.banner).toMatch(/\/gemini-banner\.jpg$/);
    expect(productsFor("ai", "gemini-pro")[0]?.image).toBe(getProductPage("ai", "gemini-pro")?.banner);
  });
  it("keeps genuinely missing Free Fire currency artwork undefined", () => {
    expect(gamePages["free-fire"]?.artwork).toBeUndefined();
  });
  it("uses spotify-banner.png at the Spotify page", () => {
    expect(getProductPage("gaming", "spotify")?.banner).toMatch(/\/spotify-banner\.png$/);
  });
  it("formats exact TND totals without rounding supplied prices", () => {
    expect(formatTnd(39.99)).toBe("39.99 TND");
    expect(formatTnd(79.99)).toBe("79.99 TND");
    expect(formatTnd(29.99)).toBe("29.99 TND");
    expect(formatTnd(5)).toBe("5 TND");
  });
  it("sends the selected game, package, quantity and price through existing WhatsApp", () => {
    const p = productsFor("brawl-stars", "topup").find((item) => item.quantity === "950 Gems");
    expect(p).toBeDefined();
    if (!p) throw new Error("Missing confirmed Brawl Stars package");
    const message = buildProductOrderMessage(p);
    expect(message).toContain("Jeu / Service : Brawl Stars");
    expect(message).toContain("Pack : 950 Gems");
    expect(message).toContain("Quantité : 950 Gems");
    expect(message).toContain("Prix total : 99.99 TND");
    const url = new URL(whatsappLink(message));
    expect(url.pathname).toBe(`/${site.whatsappNumber}`);
    expect(url.searchParams.get("text")).toBe(message);
  });
});
import { addRecent, toggleId } from "@/lib/saved";
describe("saved items", () => {
  it("recent: newest first, no duplicates, max 8", () => {
    let l: { category: string; sub: string; title: string }[] = [];
    for (let n = 0; n < 10; n++) l = addRecent(l, { category: "c" + n, sub: "s", title: "" });
    l = addRecent(l, { category: "c5", sub: "s", title: "" });
    expect(l.length).toBe(8);
    expect(l[0]?.category).toBe("c5");
    expect(l.filter((x) => x.category === "c5").length).toBe(1);
  });
  it("favorites toggle", () => { expect(toggleId(toggleId([], "a"), "a")).toEqual([]); });
  it("netflix and youtube banners mapped", () => {
    expect(getProductPage("gaming", "netflix")?.banner).toContain("netflix-banner");
    expect(getProductPage("gaming", "youtube-premium")?.banner).toContain("youtube-premium-banner");
  });
});
