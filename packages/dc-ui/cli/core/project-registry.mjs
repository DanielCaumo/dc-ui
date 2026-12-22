import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { dependencyRegistry } from "./dependency-registry.mjs";

const projectManifestPath = path.join(process.cwd(), "dc-ui.json");

async function readProjectManifest() {
  let content;

  try {
    content = await readFile(projectManifestPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error('DC-UI is not initialized. Run "dc-ui init" first.');
    }

    throw error;
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new Error("Invalid dc-ui.json: malformed JSON.");
  }
}

function validateProjectManifest(manifest) {
  for (const category of Object.keys(dependencyRegistry)) {
    if (!Array.isArray(manifest[category])) {
      throw new Error(`Invalid dc-ui.json: "${category}" must be an array.`);
    }
  }

  return manifest;
}

export async function registerPackages(plan) {
  if (!Array.isArray(plan) || plan.length === 0) {
    throw new Error("Registration plan is empty.");
  }

  const originalContent = await readFile(projectManifestPath, "utf8");

  const manifest = validateProjectManifest(await readProjectManifest());

  const registered = [];

  for (const packageInfo of plan) {
    const { category, name } = packageInfo;

    if (!dependencyRegistry[category]) {
      throw new Error(`Unknown package category "${category}".`);
    }

    if (!manifest[category].includes(name)) {
      manifest[category].push(name);
      registered.push({ category, name });
    }
  }

  if (registered.length === 0) {
    return [];
  }

  try {
    await writeFile(
      projectManifestPath,
      `${JSON.stringify(manifest, null, 2)}\n`,
      "utf8",
    );
  } catch (error) {
    await writeFile(projectManifestPath, originalContent, "utf8").catch(
      () => {},
    );

    throw error;
  }

  return registered;
}
