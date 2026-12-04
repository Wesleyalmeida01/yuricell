import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";

const assetsDirectory = resolve("dist", "assets");
const assets = readdirSync(assetsDirectory);
const budgets = [
  { extension: ".js", label: "JavaScript", limit: 160 * 1024 },
  { extension: ".css", label: "CSS", limit: 20 * 1024 },
];

for (const budget of budgets) {
  const files = assets.filter((file) => file.endsWith(budget.extension));
  if (files.length === 0) {
    throw new Error(`No ${budget.label} assets found in ${assetsDirectory}.`);
  }

  const size = files.reduce(
    (total, file) => total + gzipSync(readFileSync(resolve(assetsDirectory, file))).length,
    0,
  );
  const formattedSize = `${(size / 1024).toFixed(1)} KiB`;
  const formattedLimit = `${(budget.limit / 1024).toFixed(0)} KiB`;

  console.log(`${budget.label}: ${formattedSize} gzipped (budget: ${formattedLimit})`);
  if (size > budget.limit) {
    throw new Error(`${budget.label} bundle exceeds its ${formattedLimit} gzip budget.`);
  }
}
