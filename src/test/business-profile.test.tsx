import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ReviewsSection } from "@/components/landing/PortfolioSections";
import { testimonials } from "@/components/landing/data";

describe("testimonial carousel", () => {
  it("includes the full set of comments", async () => {
    render(<ReviewsSection />);

    expect(screen.getAllByRole("button", { name: /Ver avaliação/ })).toHaveLength(
      testimonials.length,
    );
    expect(testimonials).toHaveLength(8);

    expect(await screen.findByText("wesley Almeida")).toBeInTheDocument();
    expect(screen.getByText("Avaliação escrita no Google")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver avaliação 2" }));
    expect(await screen.findByText("Marcel Lopes")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver avaliação 5" }));
    expect(await screen.findByText("Ana Beatriz")).toBeInTheDocument();
  });
});
