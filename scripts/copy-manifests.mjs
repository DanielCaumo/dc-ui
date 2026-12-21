import { cp, mkdir } from "node:fs/promises";

const sourceDirectory = "manifests";
const destinationDirectory = "dist/manifests";

await mkdir(destinationDirectory, { recursive: true });

await cp(sourceDirectory, destinationDirectory, {
  recursive: true,
  force: true,
});

console.log("Manifests copied successfully.");
