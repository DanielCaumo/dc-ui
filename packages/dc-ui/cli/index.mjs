#!/usr/bin/env node

import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { runThemeCommand } from "./commands/theme.mjs";

const currentDirectory = process.cwd();

const cliDirectory = path.dirname(fileURLToPath(import.meta.url));
const templatesDirectory = path.join(cliDirectory, "templates");

const projectConfig = path.join(currentDirectory, "dc-ui.json");

const filesToInitialize = [
  {
    source: "dc-ui.json",
    destination: projectConfig,
  },
  {
    source: "dc-ui.css",
    destination: path.join(currentDirectory, "src/styles/dc-ui.css"),
  },
  {
    source: "dc-ui-tokens.css",
    destination: path.join(currentDirectory, "src/styles/dc-ui-tokens.css"),
  },
  {
    source: "dc-ui-themes/index.css",
    destination: path.join(
      currentDirectory,
      "src/styles/dc-ui-themes/index.css",
    ),
  },
  {
    source: "dc-ui-themes/dc.css",
    destination: path.join(currentDirectory, "src/styles/dc-ui-themes/dc.css"),
  },
];

function showHelp() {
  console.log(`
DC-UI CLI

Usage:
  dc-ui <command>

Commands:
  init                  Initialize DC-UI in the current project

  theme list            List available themes
  theme add <name>      Add an official theme
  theme create <name>   Create a custom theme
  theme remove <name>   Remove a theme

Options:
  --help, -h            Show this help message
  --version, -v         Show CLI version
`);
}

async function initialize() {
  for (const file of filesToInitialize) {
    const destinationDirectory = path.dirname(file.destination);

    await mkdir(destinationDirectory, { recursive: true });

    try {
      await copyFile(
        path.join(templatesDirectory, file.source),
        file.destination,
        1,
      );

      console.log(
        `Created ${path.relative(currentDirectory, file.destination)}`,
      );
    } catch (error) {
      if (error.code === "EEXIST") {
        console.log(
          `Skipped ${path.relative(currentDirectory, file.destination)} (already exists)`,
        );
        continue;
      }

      throw error;
    }
  }

  console.log("\nDC-UI initialized successfully.");
}

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (!command || command === "--help" || command === "-h") {
    showHelp();
    return;
  }

  if (command === "--version" || command === "-v") {
    console.log("0.1.0");
    return;
  }

  if (command === "init") {
    await initialize();
    return;
  }

  if (command === "theme") {
    await runThemeCommand(args);
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
