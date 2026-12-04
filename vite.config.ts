import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import business from "./src/data/business.json";

const repositoryName = process.env["GITHUB_REPOSITORY"]?.split("/")[1];
const base =
  process.env["GITHUB_PAGES"] === "true" && repositoryName && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}/`
    : "/";

function businessSchemaPlugin(): Plugin {
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    telephone: business.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.openingHours.daysOfWeek,
        opens: business.openingHours.opens,
        closes: business.openingHours.closes,
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.location.latitude,
      longitude: business.location.longitude,
    },
    hasMap: business.location.googleMapsUrl,
    sameAs: [business.instagramUrl],
  }).replace(/</g, "\\u003c");

  return {
    name: "business-schema",
    transformIndexHtml(html) {
      if (!html.includes("%BUSINESS_SCHEMA%")) {
        throw new Error("Missing %BUSINESS_SCHEMA% placeholder in index.html.");
      }

      return html.replace("%BUSINESS_SCHEMA%", schema);
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), businessSchemaPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
