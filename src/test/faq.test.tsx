import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FAQSection } from "@/components/landing/FAQSection";

describe("FAQ section", () => {
  it("keeps the expanded state and panel relationship in sync", () => {
    render(<FAQSection />);

    const question = screen.getByRole("button", { name: /qual é o prazo para o conserto/i });
    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(question).toHaveAttribute("aria-controls", "faq-0");

    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "false");
    expect(question).not.toHaveAttribute("aria-controls");

    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(question).toHaveAttribute("aria-controls", "faq-0");
    expect(document.getElementById("faq-0")).toBeInTheDocument();
  });
});
