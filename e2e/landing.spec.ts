import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const business = JSON.parse(
  readFileSync(new URL("../src/data/business.json", import.meta.url), "utf8"),
) as {
  telephone: string;
  address: { streetAddress: string; postalCode: string };
  openingHours: { opens: string; closes: string };
};

test("publishes structured business data from the shared profile", async ({ page }) => {
  await page.goto("/");

  const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
  expect(schemaText).toBeTruthy();

  const schema = JSON.parse(schemaText ?? "{}") as {
    telephone?: string;
    address?: { streetAddress?: string; postalCode?: string };
    openingHoursSpecification?: Array<{ opens?: string; closes?: string }>;
  };
  expect(schema.telephone).toBe(business.telephone);
  expect(schema.address?.streetAddress).toBe(business.address.streetAddress);
  expect(schema.address?.postalCode).toBe(business.address.postalCode);
  expect(schema.openingHoursSpecification?.[0]?.opens).toBe(business.openingHours.opens);
  expect(schema.openingHoursSpecification?.[0]?.closes).toBe(business.openingHours.closes);
});

test("mobile navigation opens and closes when a section is selected", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Abrir menu" });
  await menuButton.click();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );

  await page
    .getByRole("banner")
    .getByRole("navigation")
    .last()
    .getByRole("link", { name: "Dúvidas" })
    .click();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});

test("shows Wesley's review alongside Keke's in the first reviews slide", async ({ page }) => {
  await page.goto("/");

  const reviews = page.getByRole("region", { name: "Avaliações dos clientes" });
  await reviews.scrollIntoViewIfNeeded();
  await expect(reviews.getByText("Keke Almeida")).toBeVisible();
  await expect(reviews.getByText("wesley Almeida")).toBeVisible();

  await reviews.getByRole("button", { name: "Ver conjunto de avaliações 2" }).click();
  await expect(reviews.getByText("Marcel Lopes")).toBeVisible();
});

test("quote form opens WhatsApp with the submitted details", async ({ page }) => {
  await page.context().route("**/*", (route) => {
    const hostname = new URL(route.request().url()).hostname;
    if (hostname === "wa.me" || hostname === "api.whatsapp.com") {
      return route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<title>WhatsApp mock</title>",
      });
    }

    return route.continue();
  });
  await page.goto("/");

  await page.getByLabel("Seu nome").fill("Ana Silva");
  await page.getByLabel("WhatsApp / telefone").fill("(85) 98765-4321");
  await page.getByLabel("Qual aparelho?").fill("iPhone 13");
  await page
    .getByLabel("Conte um pouco sobre o problema")
    .fill("A tela está quebrada e não responde ao toque.");

  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: /Enviar pedido de orçamento/ }).click();
  const popup = await popupPromise;

  await expect(popup).toHaveURL(/^https:\/\/wa\.me\/5585985867574/);
  const message = new URL(popup.url()).searchParams.get("text");
  expect(message).toContain("Meu nome é Ana Silva.");
  expect(message).toContain("Telefone: 85987654321");
  expect(message).toContain("Aparelho: iPhone 13");
  await expect(page.getByRole("status")).toContainText("Pedido recebido.");
});
