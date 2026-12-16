import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { buildProductOrderMessage, canPurchase, getSub, productsFor, searchCatalog } from "@/config/catalog";
import { getProductPage } from "@/config/product-pages";
import { StoreProductPage } from "@/components/StoreProductPage";
import { I18nProvider } from "@/lib/i18n";

vi.mock("@/components/ProductBrowser", () => ({ Breadcrumbs: () => null, ProductCard: () => null }));
vi.mock("@/lib/saved", () => ({ FavoriteButton: () => null }));

describe("Confirmed new game rules", () => {
  it.each([["clash-royale", "Clash Royale"], ["brawl-stars", "Brawl Stars"]])("connects %s to the existing recharge catalog without inventing offers", (category, name) => {
    const page = getProductPage(category, "topup");
    expect(page?.title.en).toBe(name);
    expect(page?.rechargeSub).toBe("topup");
    expect(getSub(category, "topup")?.tags).toEqual(["games", "topups"]);
    expect(searchCatalog(name, "en").some((result) => result.link.to === "/services/$category/$sub" && result.link.params.category === category && result.link.params.sub === "topup")).toBe(true);
    if (category === "clash-royale") expect(productsFor(category, "topup")).toEqual([]);
  });
  it("offers GTA VI Standard Edition at exactly 229.9 TND and permits purchase", () => {
    const standard = productsFor("gta-vi", "editions").find((p) => p.id === "gta-vi-standard");
    if (!standard) throw new Error("Standard Edition missing");
    expect(standard.price).toBe(229.9);
    expect(standard.availability).toBe("available");
    expect(canPurchase(standard)).toBe(true);
    expect(buildProductOrderMessage(standard)).toContain("Prix total : 229.90 TND");
    expect(buildProductOrderMessage(standard)).toContain("Pack : Standard Edition");
  });
  it("GTA VI Ultimate Edition is unavailable with no invented price and cannot be purchased", () => {
    const ultimate = productsFor("gta-vi", "editions").find((p) => p.id === "gta-vi-ultimate");
    if (!ultimate) throw new Error("Ultimate Edition missing");
    expect(ultimate.availability).toBe("unavailable");
    expect(ultimate.price).toBeUndefined();
    expect(canPurchase(ultimate)).toBe(false);
  });
  it("does not invent Fortnite recharge quantities or prices", () => {
    expect(productsFor("fortnite", "v-bucks")).toEqual([]);
  });
  it("selecting Ultimate removes both purchase links and disables both purchase controls", () => {
    const page = getProductPage("gta-vi", "editions");
    if (!page) throw new Error("GTA VI page missing");
    render(<I18nProvider><StoreProductPage page={page} category="gta-vi" sub="editions" list={productsFor("gta-vi", "editions")} /></I18nProvider>);
    expect(screen.queryByTestId("desktop-summary")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /PlayStation/ }));
    const desktop = screen.getByTestId("desktop-summary");
    const mobile = screen.getByTestId("mobile-summary");
    expect(within(desktop).getByRole("link").getAttribute("href")).toContain("229.90");
    fireEvent.click(screen.getByRole("button", { name: /^Ultimate Edition/ }));
    for (const summary of [desktop, mobile]) {
      expect(within(summary).queryByRole("link")).toBeNull();
      expect(within(summary).getByRole("button")).toBeDisabled();
    }
    fireEvent.click(screen.getByRole("button", { name: /^Standard Edition/ }));
    for (const summary of [desktop, mobile]) expect(within(summary).getByRole("link").getAttribute("href")).toContain("Standard%20Edition");
  });
  it("Xbox editions show after choosing Xbox at 300 and 350 TND", () => {
    const page = getProductPage("gta-vi", "editions");
    if (!page) throw new Error("GTA VI page missing");
    render(<I18nProvider><StoreProductPage page={page} category="gta-vi" sub="editions" list={productsFor("gta-vi", "editions")} /></I18nProvider>);
    fireEvent.click(screen.getByRole("button", { name: /Xbox/ }));
    expect(within(screen.getByTestId("desktop-summary")).getByRole("link").getAttribute("href")).toContain("300");
    const find = (id: string) => productsFor("gta-vi", "editions").find((x) => x.id === id);
    expect(find("gta-vi-xbox-standard")?.price).toBe(300);
    expect(find("gta-vi-xbox-ultimate")?.price).toBe(350);
    for (const id of ["gta-vi-xbox-standard", "gta-vi-xbox-ultimate"]) { const p = find(id); expect(p && canPurchase(p)).toBe(true); }
  });
  it("shows the supplied PlayStation Standard artwork and keeps the Ultimate artwork untouched", () => {
    const find = (id: string) => productsFor("gta-vi", "editions").find((x) => x.id === id);
    expect(find("gta-vi-standard")?.image).toContain("gta-vi-playstation-standard.webp");
    expect(find("gta-vi-ultimate")?.image).toContain("gta-vi-ultimate-edition.webp");
  });
  it("Shadow Fight 4: Arena has no invented offers", () => {
    expect(productsFor("shadow-fight-4", "topup")).toEqual([]);
    expect(getProductPage("shadow-fight-4", "topup")?.rechargeSub).toBe("topup");
  });
});
