import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import LandingPage from "@/routes/index";

afterEach(() => {
  vi.restoreAllMocks();
});

function fillQuoteForm() {
  fireEvent.change(screen.getByLabelText("Seu nome"), {
    target: { value: "Ana Silva" },
  });
  fireEvent.change(screen.getByLabelText("WhatsApp / telefone"), {
    target: { value: "(85) 98765-4321" },
  });
  fireEvent.change(screen.getByLabelText("Qual aparelho?"), {
    target: { value: "iPhone 13" },
  });
  fireEvent.change(screen.getByLabelText("Conte um pouco sobre o problema"), {
    target: { value: "A tela está quebrada e não responde ao toque." },
  });
}

describe("Landing page", () => {
  it("renders the hero and its quote action", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /Seu celular de volta\. Sua rotina também\./,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Solicitar orçamento/ })).toBeInTheDocument();
  });

  it("shows validation errors and does not open WhatsApp for an empty quote", async () => {
    const openWindow = vi.spyOn(window, "open");
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: /Enviar pedido de orçamento/ }));

    expect(await screen.findByText("Digite seu nome.")).toBeInTheDocument();
    expect(screen.getByText("Digite um telefone com DDD válido.")).toBeInTheDocument();
    const nameInput = screen.getByRole("textbox", { name: /seu nome/i });
    expect(nameInput).toHaveAttribute("aria-describedby", "quote-name-error");
    expect(document.getElementById("quote-name-error")).toHaveTextContent("Digite seu nome.");
    expect(openWindow).not.toHaveBeenCalled();
  });

  it("opens a WhatsApp quote with the validated contact details", async () => {
    const openWindow = vi.spyOn(window, "open").mockImplementation(() => window);
    render(<LandingPage />);
    fillQuoteForm();

    fireEvent.click(screen.getByRole("button", { name: /Enviar pedido de orçamento/ }));

    expect(await screen.findByRole("status")).toHaveTextContent("Pedido recebido.");
    expect(openWindow).toHaveBeenCalledTimes(1);
    const [url, target] = openWindow.mock.calls[0] ?? [];
    expect(target).toBe("_blank");
    const message = new URL(String(url)).searchParams.get("text");
    expect(message).toContain("Olá, Yuri Cell! Meu nome é Ana Silva.");
    expect(message).toContain("Telefone: 85987654321");
    expect(message).toContain("Aparelho: iPhone 13");
  });

  it("shows an accessible error when the browser blocks the WhatsApp popup", async () => {
    vi.spyOn(window, "open").mockReturnValue(null);
    render(<LandingPage />);
    fillQuoteForm();

    fireEvent.click(screen.getByRole("button", { name: /Enviar pedido de orçamento/ }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível abrir o WhatsApp.",
    );
  });

  it("opens and closes the mobile navigation", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "Fechar menu" }));
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
