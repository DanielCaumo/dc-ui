import { createRequire } from "node:module";
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

const projectDirectory = process.cwd();

const projectManifestPath = path.join(projectDirectory, "dc-ui.json");

const themesDirectory = path.join(
  projectDirectory,
  "src",
  "styles",
  "dc-ui-themes",
);

const themesEntryPoint = path.join(themesDirectory, "index.css");

const require = createRequire(path.join(projectDirectory, "package.json"));

function validateThemeName(name) {
  if (!name || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
    throw new Error(
      "Invalid theme name. Use lowercase letters, numbers, and hyphens. The name must start with a letter.",
    );
  }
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

function officialThemeImport(name) {
  return `@import "dc-ui/themes/${name}.css";`;
}

function customThemeImport(name) {
  return `@import "./${name}.css";`;
}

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

  let manifest;

  try {
    manifest = JSON.parse(content);
  } catch {
    throw new Error("Invalid dc-ui.json: malformed JSON.");
  }

  if (
    !manifest.themes ||
    !Array.isArray(manifest.themes.official) ||
    !Array.isArray(manifest.themes.custom)
  ) {
    throw new Error("Invalid DC-UI project manifest.");
  }

  return { content, manifest };
}

async function getThemesEntryPoint() {
  try {
    return await readFile(themesEntryPoint, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error('DC-UI is not initialized. Run "dc-ui init" first.');
    }

    throw error;
  }
}

async function getOfficialThemeNames() {
  let foundationsEntry;

  try {
    foundationsEntry = require.resolve("dc-ui/foundations.css");
  } catch {
    throw new Error(
      'The "dc-ui" package was not found. Install it in the consumer project first.',
    );
  }

  const distDirectory = path.dirname(foundationsEntry);
  const themesPackageDirectory = path.join(distDirectory, "themes");

  let files;

  try {
    files = await readdir(themesPackageDirectory);
  } catch (error) {
    if (error.code === "ENOENT") {
      return new Set();
    }

    throw error;
  }

  return new Set(
    files
      .filter((file) => file.endsWith(".css"))
      .map((file) => path.basename(file, ".css"))
      .filter((name) => name !== "dc"),
  );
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

function registerThemeImport(content, importStatement, marker) {
  if (content.split(/\r?\n/).some((line) => line.trim() === importStatement)) {
    return content;
  }

  if (!content.includes(marker)) {
    throw new Error(
      `The section "${marker}" was not found in the themes entry point.`,
    );
  }

  return content.replace(marker, `${marker}\n${importStatement}`);
}

function unregisterThemeImport(content, importStatement) {
  const newline = content.includes("\r\n") ? "\r\n" : "\n";
  const lines = content.split(/\r?\n/);

  const hasImport = lines.some((line) => line.trim() === importStatement);

  if (!hasImport) {
    throw new Error(
      `The import "${importStatement}" was not found in the themes entry point.`,
    );
  }

  return lines.filter((line) => line.trim() !== importStatement).join(newline);
}

async function writeManifest(manifest) {
  await writeFile(
    projectManifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
}

async function confirmCustomThemeRemoval(name) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error(
      'Removing a custom theme requires confirmation. Use "dc-ui theme remove <name> --yes" to skip it.',
    );
  }

  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const answer = await readline.question(
      `This will permanently delete the custom CSS file for "${name}", including its customizations. Continue? (y/N) `,
    );

    return ["y", "yes"].includes(answer.trim().toLowerCase());
  } finally {
    readline.close();
  }
}

async function listThemes() {
  const { manifest } = await readProjectManifest();

  const officialThemes = await getOfficialThemeNames();
  const installedOfficial = [...new Set(manifest.themes.official)]
    .filter((name) => name !== "dc")
    .sort();

  const customThemes = [...new Set(manifest.themes.custom)].sort();

  const availableOfficial = [...officialThemes]
    .filter((name) => !installedOfficial.includes(name))
    .sort();

  console.log("\nDC-UI Themes\n");

  console.log("Default:");
  console.log("  dc");

  console.log("\nOfficial (installed):");
  console.log(
    installedOfficial.length
      ? installedOfficial.map((name) => `  ${name}`).join("\n")
      : "  None",
  );

  console.log("\nCustom:");
  console.log(
    customThemes.length
      ? customThemes.map((name) => `  ${name}`).join("\n")
      : "  None",
  );

  console.log("\nAvailable official themes:");
  console.log(
    availableOfficial.length
      ? availableOfficial.map((name) => `  ${name}`).join("\n")
      : "  None",
  );

  console.log("");
}

async function addOfficialTheme(name) {
  validateThemeName(name);

  if (name === "dc") {
    throw new Error(
      'The "dc" theme is the default theme and does not need to be added.',
    );
  }

  const officialThemes = await getOfficialThemeNames();

  if (!officialThemes.has(name)) {
    throw new Error(
      `The official theme "${name}" is not available in the installed dc-ui package.`,
    );
  }

  const { content: manifestContent, manifest } = await readProjectManifest();

  const entryPointContent = await getThemesEntryPoint();

  if (manifest.themes.official.includes(name)) {
    throw new Error(`The official theme "${name}" is already registered.`);
  }

  if (manifest.themes.custom.includes(name)) {
    throw new Error(
      `The theme "${name}" is already registered as a custom theme.`,
    );
  }

  const importStatement = officialThemeImport(name);
  const updatedEntryPoint = registerThemeImport(
    entryPointContent,
    importStatement,
    "/* Official themes */",
  );

  const updatedManifest = {
    ...manifest,
    themes: {
      ...manifest.themes,
      official: [...manifest.themes.official, name],
    },
  };

  try {
    await writeFile(themesEntryPoint, updatedEntryPoint, "utf8");
    await writeManifest(updatedManifest);
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await writeFile(projectManifestPath, manifestContent, "utf8").catch(
      () => {},
    );

    throw error;
  }

  console.log(`Registered: ${importStatement}`);
  console.log("Updated: dc-ui.json");
  console.log("\nOfficial theme added successfully.");
}

async function createTheme(name) {
  validateThemeName(name);

  if (name === "dc") {
    throw new Error('The "dc" theme is reserved for the default theme.');
  }

  const officialThemes = await getOfficialThemeNames();

  if (officialThemes.has(name)) {
    throw new Error(`The theme "${name}" is an official DC-UI theme.`);
  }

  const customThemes = await getCustomThemeNames();

  if (customThemes.has(name)) {
    throw new Error(`The custom theme "${name}" already exists.`);
  }

  const { content: manifestContent, manifest } = await readProjectManifest();

  const entryPointContent = await getThemesEntryPoint();

  if (
    manifest.themes.official.includes(name) ||
    manifest.themes.custom.includes(name)
  ) {
    throw new Error(`The theme "${name}" is already registered.`);
  }

  await mkdir(themesDirectory, { recursive: true });

  const themeFile = path.join(themesDirectory, `${name}.css`);

  await writeFile(themeFile, createThemeTemplate(name), { flag: "wx" });

  const importStatement = customThemeImport(name);
  const updatedEntryPoint = registerThemeImport(
    entryPointContent,
    importStatement,
    "/* Custom themes */",
  );

  const updatedManifest = {
    ...manifest,
    themes: {
      ...manifest.themes,
      custom: [...manifest.themes.custom, name],
    },
  };

  try {
    await writeFile(themesEntryPoint, updatedEntryPoint, "utf8");
    await writeManifest(updatedManifest);
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await writeFile(projectManifestPath, manifestContent, "utf8").catch(
      () => {},
    );

    await unlink(themeFile).catch(() => {});

    throw error;
  }

  console.log(`Created: src/styles/dc-ui-themes/${name}.css`);
  console.log(`Registered: ${importStatement}`);
  console.log("Updated: dc-ui.json");
  console.log("\nCustom theme created successfully.");
}

async function removeTheme(name, skipConfirmation = false) {
  validateThemeName(name);

  if (name === "dc") {
    throw new Error(
      'The "dc" theme is the default theme and cannot be removed.',
    );
  }

  const { content: manifestContent, manifest } = await readProjectManifest();

  const entryPointContent = await getThemesEntryPoint();

  const isOfficial = manifest.themes.official.includes(name);
  const isCustom = manifest.themes.custom.includes(name);

  if (isOfficial && isCustom) {
    throw new Error(
      `The theme "${name}" is registered as both official and custom. Check dc-ui.json.`,
    );
  }

  if (!isOfficial && !isCustom) {
    throw new Error(`The theme "${name}" is not registered in dc-ui.json.`);
  }

  if (isCustom && !skipConfirmation) {
    const confirmed = await confirmCustomThemeRemoval(name);

    if (!confirmed) {
      console.log("Theme removal cancelled.");
      return;
    }
  }

  const importStatement = isOfficial
    ? officialThemeImport(name)
    : customThemeImport(name);

  const updatedEntryPoint = unregisterThemeImport(
    entryPointContent,
    importStatement,
  );

  const updatedManifest = {
    ...manifest,
    themes: {
      ...manifest.themes,
      official: manifest.themes.official.filter((theme) => theme !== name),
      custom: manifest.themes.custom.filter((theme) => theme !== name),
    },
  };

  const themeFile = path.join(themesDirectory, `${name}.css`);

  if (isCustom) {
    try {
      await readFile(themeFile, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(
          `The CSS file for custom theme "${name}" was not found.`,
        );
      }

      throw error;
    }
  }

  try {
    await writeFile(themesEntryPoint, updatedEntryPoint, "utf8");
    await writeManifest(updatedManifest);

    if (isCustom) {
      await unlink(themeFile);
    }
  } catch (error) {
    await writeFile(themesEntryPoint, entryPointContent, "utf8").catch(
      () => {},
    );

    await writeFile(projectManifestPath, manifestContent, "utf8").catch(
      () => {},
    );

    throw error;
  }

  console.log(`Unregistered: ${importStatement}`);

  if (isCustom) {
    console.log(`Removed: src/styles/dc-ui-themes/${name}.css`);
  }

  console.log("Updated: dc-ui.json");
  console.log("\nTheme removed successfully.");
}

export async function runThemeCommand(args) {
  const [command, name, ...extraArgs] = args;

  if (command === "list") {
    if (name || extraArgs.length > 0) {
      throw new Error('"theme list" does not accept arguments.');
    }

    await listThemes();
    return;
  }

  if (command === "add") {
    if (!name || extraArgs.length > 0) {
      throw new Error('"theme add" requires only a theme name.');
    }

    await addOfficialTheme(name);
    return;
  }

  if (command === "create") {
    if (!name || extraArgs.length > 0) {
      throw new Error('"theme create" requires only a theme name.');
    }

    await createTheme(name);
    return;
  }

  if (command === "remove") {
    if (
      !name ||
      extraArgs.length > 1 ||
      (extraArgs.length === 1 && extraArgs[0] !== "--yes")
    ) {
      throw new Error("Usage: dc-ui theme remove <name> [--yes].");
    }

    await removeTheme(name, extraArgs.includes("--yes"));
    return;
  }

  throw new Error(
    'Unknown theme command. Available commands: "theme list", "theme add <name>", "theme create <name>" and "theme remove <name>".',
  );
}
