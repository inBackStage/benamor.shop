import { describe, expect, it } from "vitest";
import { buildPlanMessage, operators } from "@/config/offers";
import { productsFor } from "@/config/catalog";
import { rechargeGames } from "@/config/game-order";

describe("Confirmed internet packages", () => {
  it.each([
    ["ooredoo", [["1 GB (1-day validity)", 3.5], ["1 GB", 5], ["4 GB", 10], ["6 GB", 15], ["8 GB", 19], ["10 GB", 24], ["25 GB", 28], ["30 GB", 35]]],
    ["tt", [["1.5 GB", 6], ["4 GB", 12], ["25 GB", 32]]],
    ["orange", [["1 GB (1-day validity)", 4], ["1 GB", 5], ["4 GB", 10], ["25 GB", 28], ["30 GB", 35]]],
  ] as const)("keeps the exact %s quantities, validity and prices", (id, expected) => {
    const operator = operators.find((op) => op.id === id);
    if (!operator) throw new Error("Missing operator");
    expect(operator.plans.map((p) => [p.data, p.price])).toEqual(expected);
    expect(productsFor("mobile", "internet").filter((p) => p.attributes?.["operator"] === operator.name).map((p) => [p.attributes?.["data"], p.price])).toEqual(expected);
  });
  it("hands off the one-day Ooredoo package at exactly 3.50 TND", () => {
    const operator = operators.find((op) => op.id === "ooredoo");
    const plan = operator?.plans[0];
    if (!operator || !plan) throw new Error("Missing one-day package");
    expect(buildPlanMessage(operator.name, plan)).toBe("Bonjour BEN AMOR, je souhaite commander la recharge Ooredoo 1 GB (1-day validity) (3.50 TND)");
  });
  it("preserves the requested shared recharge order and existing route IDs", () => {
    expect(rechargeGames).toEqual([
      ["efootball", "eFootball"], ["free-fire", "Free Fire"], ["brawl-stars", "Brawl Stars"],
      ["roblox", "Roblox"], ["clash-royale", "Clash Royale"], ["fortnite", "Fortnite"],
      ["pubg", "PUBG"], ["valorant", "Valorant"], ["call-of-duty", "Call of Duty"],
      ["shadow-fight-4", "Shadow Fighters"], ["ea-sports-fc", "EA SPORTS FC"],
    ]);
  });
});