import { describe, expect, it } from "vitest";

import { createQuoteMessage, quoteSchema } from "@/components/landing/quote";

describe("quote helpers", () => {
  it.each([
    ["(85) 98765-4321", "85987654321"],
    ["+55 (85) 98765-4321", "5585987654321"],
  ])("normalizes the phone number %s", (phone, normalizedPhone) => {
    const result = quoteSchema.safeParse({
      name: "Ana Silva",
      phone,
      device: "iPhone 13",
      message: "Tela quebrada",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe(normalizedPhone);
    }
  });

  it.each(["123456789", "123456789012", "1234567890123"])(
    "rejects an unsupported phone number: %s",
    (phone) => {
      expect(
        quoteSchema.safeParse({
          name: "Ana Silva",
          phone,
          device: "iPhone 13",
          message: "Tela quebrada",
        }).success,
      ).toBe(false);
    },
  );

  it("builds a WhatsApp message from validated quote data", () => {
    const result = quoteSchema.safeParse({
      name: " Ana Silva ",
      phone: "(85) 98765-4321",
      device: " iPhone 13 ",
      message: " Tela quebrada ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(createQuoteMessage(result.data)).toBe(
        "Olá, Yuri Cell! Meu nome é Ana Silva.\nAparelho: iPhone 13\nTelefone: 85987654321\nProblema: Tela quebrada",
      );
    }
  });
});
