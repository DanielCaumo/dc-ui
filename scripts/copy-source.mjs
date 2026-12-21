import { cp, mkdir } from "node:fs/promises";

const sourceDirectory = "src";
const destinationDirectory = "dist/source";

const directories = [
  "foundations",
  "components",
  "primitives",
  "behaviors",
  "hooks",
  "utils",
];

await mkdir(destinationDirectory, { recursive: true });

for (const directory of directories) {
  await cp(
    `${sourceDirectory}/${directory}`,
    `${destinationDirectory}/${directory}`,
    {
      recursive: true,
      force: true,
      filter: (source) => {
        const filename = source.split(/[\\/]/).pop();

        return !/\.(test|spec)\.[cm]?[jt]sx?$/.test(filename);
      },
    },
  ).catch((error) => {
    if (error.code !== "ENOENT") {
      throw error;
    }
  });
}

console.log("Source files copied successfully.");
