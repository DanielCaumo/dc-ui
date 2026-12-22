import { access, copyFile, readFile, writeFile, mkdir } from "node:fs/promises";

import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { dependencyRegistry } from "./dependency-registry.mjs";

const sourceDirectory = fileURLToPath(
  new URL("../../source/", import.meta.url),
);

const projectDirectory = process.cwd();

const projectManifestPath = path.join(projectDirectory, "dc-ui.json");

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error.code === "ENOENT") {
      return false;
    }

    throw error;
  }
}

function isPathInside(parent, target) {
  const relative = path.relative(parent, target);

  return (
    relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative)
  );
}

function validateRelativePath(filePath) {
  if (
    typeof filePath !== "string" ||
    filePath.trim() === "" ||
    path.isAbsolute(filePath)
  ) {
    throw new Error(`Invalid file path: "${filePath}".`);
  }

  const resolvedPath = path.resolve(sourceDirectory, filePath);

  if (!isPathInside(sourceDirectory, resolvedPath)) {
    throw new Error(`Unsafe file path: "${filePath}".`);
  }

  return resolvedPath;
}

async function readProjectManifest() {
  if (!(await fileExists(projectManifestPath))) {
    throw new Error('dc-ui.json not found. Run "dc-ui init" first.');
  }

  const content = await readFile(projectManifestPath, "utf8");

  let manifest;

  try {
    manifest = JSON.parse(content);
  } catch {
    throw new Error("Invalid dc-ui.json: malformed JSON.");
  }

  return manifest;
}

function normalizeProjectManifest(manifest) {
  for (const category of Object.keys(dependencyRegistry)) {
    if (!Array.isArray(manifest[category])) {
      manifest[category] = [];
    }
  }

  return manifest;
}

async function prepareFiles(plan) {
  const files = [];

  for (const packageInfo of plan) {
    for (const file of packageInfo.data.files) {
      const sourcePath = validateRelativePath(file);
      const destinationPath = path.resolve(projectDirectory, "src", file);

      if (
        !isPathInside(path.resolve(projectDirectory, "src"), destinationPath)
      ) {
        throw new Error(`Unsafe destination path: "${file}".`);
      }

      if (!(await fileExists(sourcePath))) {
        throw new Error(`Source file not found: "${file}".`);
      }

      if (await fileExists(destinationPath)) {
        throw new Error(
          `File already exists: src/${file}. Installation cancelled.`,
        );
      }

      files.push({
        sourcePath,
        destinationPath,
        relativePath: file,
      });
    }
  }

  return files;
}

export async function installPackages(plan) {
  if (!Array.isArray(plan) || plan.length === 0) {
    throw new Error("Installation plan is empty.");
  }

  const projectManifest = normalizeProjectManifest(await readProjectManifest());

  const files = await prepareFiles(plan);

  const originalManifest = await readFile(projectManifestPath, "utf8");

  const createdFiles = [];

  try {
    for (const file of files) {
      await mkdir(path.dirname(file.destinationPath), {
        recursive: true,
      });

      await copyFile(
        file.sourcePath,
        file.destinationPath,
        constants.COPYFILE_EXCL,
      );

      createdFiles.push(file.destinationPath);
    }

    for (const packageInfo of plan) {
      const { category, name } = packageInfo;

      if (!projectManifest[category].includes(name)) {
        projectManifest[category].push(name);
      }
    }

    await writeFile(
      projectManifestPath,
      `${JSON.stringify(projectManifest, null, 2)}\n`,
      "utf8",
    );
  } catch (error) {
    for (const filePath of createdFiles.reverse()) {
      await import("node:fs/promises").then(({ rm }) =>
        rm(filePath, { force: true }),
      );
    }

    await writeFile(projectManifestPath, originalManifest, "utf8");

    throw error;
  }

  for (const file of files) {
    console.log(`Installed: src/${file.relativePath}`);
  }

  console.log("Updated: dc-ui.json");
}
