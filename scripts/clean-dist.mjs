import { rm } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);

const emptyEntries = [
  "button.css.js",
  "styles.js",
  "tailwind.js",
  "dc-tokens.css.js",
  "dc-themes.css.js",
];

for (const file of emptyEntries) {
  await rm(new URL(file, dist), { force: true });
}
