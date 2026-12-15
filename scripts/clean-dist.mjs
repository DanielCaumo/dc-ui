import { rm } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);

const emptyEntries = [
  "button.css.js",
  "styles.js",
  "tailwind.js",
  "dc-tokens.css.js",
  "dc-themes.css.js",
];

await Promise.all(
  emptyEntries.map((file) => rm(new URL(file, dist), { force: true })),
);
