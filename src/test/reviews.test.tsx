import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReviewsSection } from "@/components/ReviewsSection";

// Isolated form fixtures: nothing in these tests is sent to the live backend.
const { insert, limit } = vi.hoisted(() => ({
  insert: vi.fn().mockResolvedValue({ error: null }),
  limit: vi.fn().mockResolvedValue({ data: [] }),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ insert, select: () => ({ order: () => ({ limit }) }) }) },
}));
vi.mock("@/lib/i18n", () => ({ useI18n: () => ({ l: (value: { fr: string }) => value.fr }) }));

beforeEach(() => { insert.mockClear(); limit.mockClear(); });
afterEach(cleanup);

function fillReview() {
  fireEvent.change(screen.getByRole("textbox", { name: "Nom" }), { target: { value: "Form test fixture" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Avis" }), { target: { value: "Isolated form validation fixture" } });
}

describe("Customer review submission", () => {
  it.each([1, 2, 3, 4, 5])("saves name, written review and a %i-star rating through the existing backend", async (rating) => {
    render(<ReviewsSection />);
    fillReview();
    fireEvent.click(screen.getByRole("button", { name: `${rating}/5` }));
    fireEvent.click(screen.getByRole("button", { name: "Publier mon avis" }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith({
      name: "Form test fixture", comment: "Isolated form validation fixture", rating,
    }));
  });
  it("does not save a review without a selected 1–5-star rating", async () => {
    render(<ReviewsSection />);
    fillReview();
    fireEvent.click(screen.getByRole("button", { name: "Publier mon avis" }));
    await waitFor(() => expect(limit).toHaveBeenCalled());
    expect(insert).not.toHaveBeenCalled();
  });
  it.each(["Nom", "Avis"])("requires the customer's %s before saving", async (field) => {
    render(<ReviewsSection />);
    fillReview();
    fireEvent.change(screen.getByRole("textbox", { name: field }), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "3/5" }));
    fireEvent.click(screen.getByRole("button", { name: "Publier mon avis" }));
    await waitFor(() => expect(limit).toHaveBeenCalled());
    expect(insert).not.toHaveBeenCalled();
  });
});