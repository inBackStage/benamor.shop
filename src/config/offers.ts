import { site } from "./site";
import { formatTnd } from "@/lib/money";

export type Plan = { data: string; price: number };
export type Operator = { id: string; name: string; plans: Plan[] };

export const operators: Operator[] = [
  { id: "ooredoo", name: "Ooredoo", plans: [
    { data: "1 GB (1-day validity)", price: 3.5 }, { data: "1 GB", price: 4.99 },
    { data: "4 GB", price: 9.99 }, { data: "6 GB", price: 14.99 }, { data: "8 GB", price: 18.99 },
    { data: "10 GB", price: 23.99 }, { data: "25 GB", price: 27.99 }, { data: "30 GB", price: 34.99 },
  ] },
  { id: "tt", name: "Tunisie Telecom", plans: [
    { data: "1.5 GB", price: 5.99 }, { data: "4 GB", price: 11.99 }, { data: "25 GB", price: 31.99 },
  ] },
  { id: "orange", name: "Orange", plans: [
    { data: "1 GB (1-day validity)", price: 3.99 }, { data: "1 GB", price: 4.99 },
    { data: "4 GB", price: 9.99 }, { data: "25 GB", price: 27.99 }, { data: "30 GB", price: 34.99 },
  ] },
];

export function resolveOperatorId(value: unknown): string | undefined {
  return typeof value === "string" && operators.some((op) => op.id === value) ? value : undefined;
}

export const sidebarOperators = ["tt", "ooredoo", "orange"].flatMap((id) => {
  const operator = operators.find((op) => op.id === id);
  return operator ? [operator] : [];
});

export function buildPlanMessage(operator: string, plan: Plan) {
  return `Bonjour ${site.brand}, je souhaite commander la recharge ${operator} ${plan.data} (${formatTnd(plan.price)})`;
}
