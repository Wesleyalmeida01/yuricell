import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ReviewsSection } from "@/components/landing/PortfolioSections";
import { testimonials } from "@/components/landing/data";

describe("testimonial carousel", () => {
  it("shows Wesley's review alongside Keke's and keeps the full set of comments", async () => {
    render(<ReviewsSection />);

    expect(screen.getAllByRole("button", { name: /Ver conjunto de avaliações/ })).toHaveLength(
      Math.ceil(testimonials.length / 2),
    );
    expect(testimonials).toHaveLength(8);

    expect(await screen.findByText("Keke Almeida")).toBeInTheDocument();
    expect(await screen.findByText("wesley Almeida")).toBeInTheDocument();
    expect(screen.getAllByText("Avaliação escrita no Google")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "Ver conjunto de avaliações 2" }));
    expect(await screen.findByText("Marcel Lopes")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver conjunto de avaliações 3" }));
    expect(await screen.findByText("Ana Beatriz")).toBeInTheDocument();
  });
});
