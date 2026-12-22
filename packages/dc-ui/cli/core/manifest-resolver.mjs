import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { dependencyRegistry } from "./dependency-registry.mjs";

const manifestsDirectory = fileURLToPath(
  new URL("../../manifests/", import.meta.url),
);

function getManifestPath(category, name) {
  const registry = dependencyRegistry[category];

  if (!registry) {
    throw new Error(`Unknown dependency category "${category}".`);
  }

  if (registry.file) {
    return path.join(manifestsDirectory, registry.file);
  }

  return path.join(manifestsDirectory, registry.directory, `${name}.json`);
}

function validateManifest(manifest, category, name) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    throw new Error(`Invalid manifest for "${category}/${name}".`);
  }

  if (manifest.name !== name) {
    throw new Error(
      `Manifest name mismatch: expected "${name}", received "${manifest.name}".`,
    );
  }

  const expectedType = dependencyRegistry[category].manifestType;

  if (manifest.type !== expectedType) {
    throw new Error(
      `Invalid manifest type for "${category}/${name}". Expected "${expectedType}".`,
    );
  }

  if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
    throw new Error(
      `Manifest "${category}/${name}" must declare at least one file.`,
    );
  }

  for (const file of manifest.files) {
    if (
      typeof file !== "string" ||
      file.trim() === "" ||
      path.isAbsolute(file) ||
      file.split(/[\\/]/).includes("..")
    ) {
      throw new Error(
        `Invalid file path "${file}" in manifest "${category}/${name}".`,
      );
    }
  }

  if (
    !manifest.dependencies ||
    typeof manifest.dependencies !== "object" ||
    Array.isArray(manifest.dependencies)
  ) {
    throw new Error(
      `Manifest "${category}/${name}" must declare dependencies.`,
    );
  }

  for (const dependencyCategory of Object.keys(manifest.dependencies)) {
    if (!dependencyRegistry[dependencyCategory]) {
      throw new Error(
        `Unknown dependency category "${dependencyCategory}" in manifest "${category}/${name}".`,
      );
    }

    if (!Array.isArray(manifest.dependencies[dependencyCategory])) {
      throw new Error(
        `Dependencies "${dependencyCategory}" in manifest "${category}/${name}" must be an array.`,
      );
    }
  }

  return manifest;
}

export async function resolveManifest(category, name) {
  const manifestPath = getManifestPath(category, name);

  let content;

  try {
    content = await readFile(manifestPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`Manifest not found: "${category}/${name}".`);
    }

    throw error;
  }

  let manifest;

  try {
    manifest = JSON.parse(content);
  } catch {
    throw new Error(`Invalid JSON in manifest "${category}/${name}".`);
  }

  validateManifest(manifest, category, name);

  return {
    category,
    name,
    path: manifestPath,
    data: manifest,
  };
}
