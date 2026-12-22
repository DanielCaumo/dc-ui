#!/usr/bin/env node

import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  unlink,
  writeFile,
} from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { dependencyRegistry } from "./core/dependency-registry.mjs";
import { resolveManifest } from "./core/manifest-resolver.mjs";
import { resolveDependencies } from "./core/dependency-resolver.mjs";
import { registerPackages } from "./core/project-registry.mjs";

const args = process.argv.slice(2);
const [command, ...commandArgs] = args;

const VERSION = "0.1.0";

const projectDirectory = process.cwd();

const stylesDirectory = path.join(projectDirectory, "src", "styles");

const themesDirectory = path.join(stylesDirectory, "dc-ui-themes");

const themesEntryPoint = path.join(themesDirectory, "index.css");

const themesAssetsDirectory = fileURLToPath(
  new URL("../themes/", import.meta.url),
);

const projectManifestPath = path.join(projectDirectory, "dc-ui.json");

const templatesDirectory = fileURLToPath(
  new URL("./templates/", import.meta.url),
);

const manifestsDirectory = fileURLToPath(
  new URL("../manifests/themes/", import.meta.url),
);

function showHelp() {
  console.log(`
DC-UI CLI

Usage:
  dc-ui <command> [arguments]

Commands:
  init                    Initialize DC-UI project
  add <name>              Install a component or foundation
  remove <name>           Remove a component or foundation
  theme list              List available and registered themes
  theme add <name>        Install an official theme
  theme create <name>     Create a custom theme
  theme remove <name>     Remove an installed or custom theme
  --help, -h              Show help
  --version, -v           Show version
`);
}

async function initialize() {
  const files = [
    {
      source: path.join(manifestsDirectory, "..", "dc-ui.json"),
      destination: projectManifestPath,
      display: "dc-ui.json",
    },
    {
      source: path.join(templatesDirectory, "dc-ui-tokens.css"),
      destination: path.join(stylesDirectory, "dc-ui-tokens.css"),
      display: "src/styles/dc-ui-tokens.css",
    },
    {
      source: path.join(templatesDirectory, "dc-ui-themes", "index.css"),
      destination: path.join(themesDirectory, "index.css"),
      display: "src/styles/dc-ui-themes/index.css",
    },
    {
      source: path.join(templatesDirectory, "dc-ui-themes", "dc.css"),
      destination: path.join(themesDirectory, "dc.css"),
      display: "src/styles/dc-ui-themes/dc.css",
    },
  ];

  await mkdir(stylesDirectory, { recursive: true });
  await mkdir(themesDirectory, { recursive: true });

  for (const file of files) {
    try {
      await copyFile(file.source, file.destination, 1);
      console.log(`Created: ${file.display}`);
    } catch (error) {
      if (error.code === "EEXIST") {
        console.log(`Skipped: ${file.display} already exists`);
        continue;
      }

      throw error;
    }
  }

  console.log("\nDC-UI project initialized.");
}

function validateThemeName(name) {
  if (!name || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
    throw new Error(
      "Invalid theme name. Use lowercase letters, numbers, and hyphens. The name must start with a letter.",
    );
  }
}

async function getOfficialThemeNames() {
  const names = new Set(["dc"]);

  let files;

  try {
    files = await readdir(manifestsDirectory);
  } catch (error) {
    if (error.code === "ENOENT") {
      return names;
    }

    throw error;
  }

  for (const file of files) {
    if (!file.endsWith(".json")) {
      continue;
    }

    const manifestPath = path.join(manifestsDirectory, file);
    const content = await readFile(manifestPath, "utf8");
    const manifest = JSON.parse(content);

    if (manifest.type === "theme" && manifest.name) {
      names.add(manifest.name);
    }
  }

  return names;
}

async function getCustomThemeNames() {
  try {
    const files = await readdir(themesDirectory);

    return new Set(
      files
        .filter((file) => file.endsWith(".css"))
        .filter((file) => file !== "index.css" && file !== "dc.css")
        .map((file) => path.basename(file, ".css")),
    );
  } catch (error) {
    if (error.code === "ENOENT") {
      return new Set();
    }

    throw error;
  }
}

async function registerOfficialTheme(name) {
  const content = await readFile(projectManifestPath, "utf8");
  const manifest = JSON.parse(content);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.official) ||
    !Array.isArray(manifest.themes.custom)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  if (manifest.themes.custom.includes(name)) {
    throw new Error(
      `The theme "${name}" is already registered as a custom theme.`,
    );
  }

  if (!manifest.themes.official.includes(name)) {
    manifest.themes.official.push(name);
  }

  await writeFile(
    projectManifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
}

function createThemeTemplate(name) {
  return `/**
 * DC-UI — Custom Theme: ${name}
 *
 * Customize the semantic tokens for this theme.
 * Only declare the tokens you want to override.
 */

/* Light appearance */
[data-dc-theme="${name}"][data-dc-appearance="light"] {
  /* --dc-color-primary: #your-color; */
}

/* Dark appearance */
[data-dc-theme="${name}"][data-dc-appearance="dark"] {
  /* --dc-color-primary: #your-color; */
}
`;
}

function importStatementFor(name) {
  return `@import "./${name}.css";`;
}

async function registerThemeImport(name) {
  let content;

  try {
    content = await readFile(themesEntryPoint, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        'DC-UI is not initialized. Run "dc-ui init" before creating themes.',
      );
    }

    throw error;
  }

  const importStatement = importStatementFor(name);

  if (content.includes(importStatement)) {
    return;
  }

  const customThemesMarker = "/* Custom themes */";

  if (content.includes(customThemesMarker)) {
    content = content.replace(
      customThemesMarker,
      `${customThemesMarker}\n${importStatement}`,
    );
  } else {
    content = `${content.trimEnd()}\n\n${customThemesMarker}\n${importStatement}\n`;
  }

  await writeFile(themesEntryPoint, content, "utf8");
}

async function registerCustomTheme(name) {
  const content = await readFile(projectManifestPath, "utf8");
  const manifest = JSON.parse(content);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.custom) ||
    !Array.isArray(manifest.themes.official)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  if (manifest.themes.official.includes(name)) {
    throw new Error(
      `The theme "${name}" is already registered as an official theme.`,
    );
  }

  if (!manifest.themes.custom.includes(name)) {
    manifest.themes.custom.push(name);
  }

  await writeFile(
    projectManifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
}

async function listThemes() {
  let manifestContent;

  try {
    manifestContent = await readFile(projectManifestPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error('DC-UI is not initialized. Run "dc-ui init" first.');
    }

    throw error;
  }

  const manifest = JSON.parse(manifestContent);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.official) ||
    !Array.isArray(manifest.themes.custom)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  const officialThemes = await getOfficialThemeNames();

  const installedOfficial = [...new Set(manifest.themes.official)]
    .filter((name) => name !== "dc")
    .sort();

  const customThemes = [...new Set(manifest.themes.custom)].sort();

  const availableOfficial = [...officialThemes]
    .filter((name) => name !== "dc" && !installedOfficial.includes(name))
    .sort();

  console.log("\nDC-UI Themes\n");

  console.log("Default:");
  console.log("  dc");

  console.log("\nOfficial (installed):");

  if (installedOfficial.length === 0) {
    console.log("  None");
  } else {
    for (const name of installedOfficial) {
      console.log(`  ${name}`);
    }
  }

  console.log("\nCustom:");

  if (customThemes.length === 0) {
    console.log("  None");
  } else {
    for (const name of customThemes) {
      console.log(`  ${name}`);
    }
  }

  console.log("\nAvailable official themes:");

  if (availableOfficial.length === 0) {
    console.log("  None");
  } else {
    for (const name of availableOfficial) {
      console.log(`  ${name}`);
    }
  }

  console.log("");
}

async function addOfficialTheme(name) {
  validateThemeName(name);

  const officialThemes = await getOfficialThemeNames();

  if (!officialThemes.has(name)) {
    throw new Error(`The official theme "${name}" does not exist.`);
  }

  if (name === "dc") {
    throw new Error(
      'The "dc" theme is the default theme and does not need to be installed.',
    );
  }

  let manifestContent;
  let entryPointContent;

  try {
    manifestContent = await readFile(projectManifestPath, "utf8");
    entryPointContent = await readFile(themesEntryPoint, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        'DC-UI is not initialized. Run "dc-ui init" before adding themes.',
      );
    }

    throw error;
  }

  const manifest = JSON.parse(manifestContent);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.official) ||
    !Array.isArray(manifest.themes.custom)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  if (manifest.themes.official.includes(name)) {
    throw new Error(`The official theme "${name}" is already installed.`);
  }

  if (manifest.themes.custom.includes(name)) {
    throw new Error(
      `The theme "${name}" is already registered as a custom theme.`,
    );
  }

  const themeFile = path.join(themesDirectory, `${name}.css`);
  const sourceFile = path.join(themesAssetsDirectory, `${name}.css`);

  await mkdir(themesDirectory, { recursive: true });

  try {
    await copyFile(sourceFile, themeFile, 1);

    await registerThemeImport(name);

    await registerOfficialTheme(name);
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await writeFile(projectManifestPath, manifestContent, "utf8").catch(
      () => {},
    );

    await unlink(themeFile).catch(() => {});

    if (error.code === "ENOENT" && error.path === sourceFile) {
      throw new Error(
        `The CSS file for official theme "${name}" was not found in the DC-UI package.`,
      );
    }

    if (error.code === "EEXIST") {
      throw new Error(
        `A theme file named "${name}.css" already exists. Check your custom themes.`,
      );
    }

    throw error;
  }

  console.log(`Installed: src/styles/dc-ui-themes/${name}.css`);
  console.log(`Registered: ${importStatementFor(name)}`);
  console.log("Updated: dc-ui.json");
  console.log("\nOfficial theme installed successfully.");
}

async function createTheme(name) {
  validateThemeName(name);

  const officialThemes = await getOfficialThemeNames();

  if (officialThemes.has(name)) {
    throw new Error(
      `The theme "${name}" is an official DC-UI theme and cannot be created as a custom theme.`,
    );
  }

  const customThemes = await getCustomThemeNames();

  if (customThemes.has(name)) {
    throw new Error(`The custom theme "${name}" already exists.`);
  }

  let manifestContent;
  let entryPointContent;

  try {
    manifestContent = await readFile(projectManifestPath, "utf8");
    entryPointContent = await readFile(themesEntryPoint, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        'DC-UI is not initialized. Run "dc-ui init" before creating themes.',
      );
    }

    throw error;
  }

  const manifest = JSON.parse(manifestContent);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.custom) ||
    !Array.isArray(manifest.themes.official)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  if (manifest.themes.custom.includes(name)) {
    throw new Error(`The custom theme "${name}" is already registered.`);
  }

  if (manifest.themes.official.includes(name)) {
    throw new Error(
      `The theme "${name}" is already registered as an official theme.`,
    );
  }

  const themeFile = path.join(themesDirectory, `${name}.css`);

  await mkdir(themesDirectory, { recursive: true });

  await writeFile(themeFile, createThemeTemplate(name), {
    flag: "wx",
  });

  try {
    await registerThemeImport(name);
    await registerCustomTheme(name);
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await unlink(themeFile).catch(() => {});

    throw error;
  }

  console.log(`Created: src/styles/dc-ui-themes/${name}.css`);
  console.log(`Registered: ${importStatementFor(name)}`);
  console.log("Updated: dc-ui.json");
  console.log("\nCustom theme created successfully.");
}

async function confirmThemeRemoval(name, skipConfirmation = false) {
  if (skipConfirmation) {
    return true;
  }

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error(
      'Theme removal requires confirmation. Use "dc-ui theme remove <name> --yes" to skip it.',
    );
  }

  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const answer = await readline.question(
      `This will permanently delete the local CSS file for "${name}", including any customizations. Continue? (y/N) `,
    );

    return ["y", "yes"].includes(answer.trim().toLowerCase());
  } finally {
    readline.close();
  }
}

async function removeTheme(name, skipConfirmation = false) {
  validateThemeName(name);

  if (name === "dc") {
    throw new Error(
      'The "dc" theme is the default theme and cannot be removed.',
    );
  }

  let manifestContent;
  let entryPointContent;

  try {
    manifestContent = await readFile(projectManifestPath, "utf8");
    entryPointContent = await readFile(themesEntryPoint, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error('DC-UI is not initialized. Run "dc-ui init" first.');
    }

    throw error;
  }

  const manifest = JSON.parse(manifestContent);

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.official) ||
    !Array.isArray(manifest.themes.custom)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  const isOfficial = manifest.themes.official.includes(name);
  const isCustom = manifest.themes.custom.includes(name);

  if (isOfficial && isCustom) {
    throw new Error(
      `The theme "${name}" is registered as both official and custom. Check dc-ui.json.`,
    );
  }

  if (!isOfficial && !isCustom) {
    throw new Error(`The theme "${name}" is not installed.`);
  }

  const themeFile = path.join(themesDirectory, `${name}.css`);

  try {
    await readFile(themeFile, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`The CSS file for theme "${name}" was not found.`);
    }

    throw error;
  }

  const confirmed = await confirmThemeRemoval(name, skipConfirmation);

  if (!confirmed) {
    console.log("Theme removal cancelled.");
    return;
  }

  const importStatement = importStatementFor(name);

  const newline = entryPointContent.includes("\r\n") ? "\r\n" : "\n";
  const lines = entryPointContent.split(/\r?\n/);

  const hasImport = lines.some((line) => line.trim() === importStatement);

  if (!hasImport) {
    throw new Error(
      `The import for theme "${name}" was not found in the themes entry point.`,
    );
  }

  const updatedEntryPoint = lines
    .filter((line) => line.trim() !== importStatement)
    .join(newline);

  const updatedManifest = {
    ...manifest,
    themes: {
      ...manifest.themes,
      official: manifest.themes.official.filter((theme) => theme !== name),
      custom: manifest.themes.custom.filter((theme) => theme !== name),
    },
  };

  try {
    await writeFile(themesEntryPoint, updatedEntryPoint, "utf8");

    await writeFile(
      projectManifestPath,
      `${JSON.stringify(updatedManifest, null, 2)}\n`,
      "utf8",
    );

    await unlink(themeFile);
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await writeFile(projectManifestPath, manifestContent, "utf8").catch(
      () => {},
    );

    throw error;
  }

  console.log(`Removed: src/styles/dc-ui-themes/${name}.css`);
  console.log(`Unregistered: ${importStatement}`);
  console.log("Updated: dc-ui.json");
  console.log("\nTheme removed successfully.");
}

function validatePackageName(name) {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
    throw new Error(
      "Invalid package name. Use lowercase letters, numbers, and hyphens. The name must start with a letter.",
    );
  }
}

async function findPackageCategory(name) {
  const matches = [];

  for (const [category, registry] of Object.entries(dependencyRegistry)) {
    // Foundations uses a fixed manifest, not one manifest per package.
    if (registry.file && path.basename(registry.file, ".json") !== name) {
      continue;
    }

    try {
      await resolveManifest(category, name);
      matches.push(category);
    } catch (error) {
      if (error.message.startsWith("Manifest not found:")) {
        continue;
      }

      throw error;
    }
  }

  if (matches.length === 0) {
    throw new Error(`Package "${name}" was not found.`);
  }

  if (matches.length > 1) {
    throw new Error(
      `Package "${name}" is ambiguous. Found in: ${matches.join(", ")}.`,
    );
  }

  return matches[0];
}

async function addPackage(name) {
  validatePackageName(name);

  let projectManifest;

  try {
    const content = await readFile(projectManifestPath, "utf8");
    projectManifest = JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error('DC-UI is not initialized. Run "dc-ui init" first.');
    }

    if (error instanceof SyntaxError) {
      throw new Error("Invalid dc-ui.json: malformed JSON.");
    }

    throw error;
  }

  const installed = {};

  for (const category of Object.keys(dependencyRegistry)) {
    if (!Array.isArray(projectManifest[category])) {
      throw new Error(`Invalid dc-ui.json: "${category}" must be an array.`);
    }

    installed[category] = projectManifest[category];
  }

  const category = await findPackageCategory(name);

  if (installed[category].includes(name)) {
    console.log(`"${name}" is already installed.`);
    return;
  }

  const plan = await resolveDependencies(category, name, {
    installed,
  });

  if (plan.length === 0) {
    console.log(`"${name}" is already installed.`);
    return;
  }

  console.log(
    "\nRegistration plan:",
    plan.map(({ category, name }) => `${category}/${name}`),
  );

  const registered = await registerPackages(plan);

  if (registered.length === 0) {
    console.log('All packages are already registered in "dc-ui.json".');
    return;
  }

  for (const { category, name } of registered) {
    console.log(`Registered: ${category}/${name}`);
  }

  console.log("Updated: dc-ui.json");
  console.log("\nComponent added successfully.");
}

async function main() {
  if (!command || command === "--help" || command === "-h") {
    showHelp();
    return;
  }

  if (command === "--version" || command === "-v") {
    console.log(VERSION);
    return;
  }

  if (command === "init") {
    if (commandArgs.length > 0) {
      throw new Error('"init" does not accept arguments.');
    }

    await initialize();
    return;
  }

  if (command === "theme") {
    const [themeCommand, themeName, ...extraArgs] = commandArgs;

    if (themeCommand === "list") {
      if (themeName || extraArgs.length > 0) {
        throw new Error('"theme list" does not accept arguments.');
      }

      await listThemes();
      return;
    }

    if (themeCommand === "add") {
      if (!themeName) {
        throw new Error('"theme add" requires a theme name.');
      }

      if (extraArgs.length > 0) {
        throw new Error(
          `Unexpected argument "${extraArgs[0]}" in "theme add".`,
        );
      }

      await addOfficialTheme(themeName);
      return;
    }

    if (themeCommand === "create") {
      if (!themeName) {
        throw new Error('"theme create" requires a theme name.');
      }

      if (extraArgs.length > 0) {
        throw new Error(
          `Unexpected argument "${extraArgs[0]}" in "theme create".`,
        );
      }

      await createTheme(themeName);
      return;
    }

    if (themeCommand === "remove") {
      if (!themeName) {
        throw new Error('"theme remove" requires a theme name.');
      }

      if (
        extraArgs.length > 1 ||
        (extraArgs.length === 1 && extraArgs[0] !== "--yes")
      ) {
        throw new Error("Usage: dc-ui theme remove <name> [--yes].");
      }

      await removeTheme(themeName, extraArgs.includes("--yes"));

      return;
    }

    throw new Error(
      'Unknown theme command. Available commands: "theme list", "theme add <name>", "theme create <name>" and "theme remove <name>".',
    );
  }

  if (command === "add") {
    const [name, ...extraArgs] = commandArgs;

    if (!name) {
      throw new Error('"add" requires a package name.');
    }

    if (extraArgs.length > 0) {
      throw new Error(`Unexpected argument "${extraArgs[0]}".`);
    }

    await addPackage(name);
    return;
  }

  if (command === "remove") {
    const [name, ...extraArgs] = commandArgs;

    if (!name) {
      throw new Error('"remove" requires a name.');
    }

    if (extraArgs.length > 0) {
      throw new Error(`Unexpected argument "${extraArgs[0]}".`);
    }

    console.log(`The "remove ${name}" command is not implemented yet.`);
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
