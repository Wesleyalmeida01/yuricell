import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import LandingPage from "@/routes/index";

describe("Landing page", () => {
  it("renders the hero and its quote action", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /Seu celular de volta\. Sua rotina também\./,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Solicitar orçamento/ }),
    ).toBeInTheDocument();
  });
});
