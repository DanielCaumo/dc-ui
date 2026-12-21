import { copyFile, mkdir } from "node:fs/promises";

await mkdir("dist", { recursive: true });

await copyFile("src/entries/tailwind.css", "dist/tailwind.css");
