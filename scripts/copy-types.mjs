import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("dist/types", { recursive: true });

copyFileSync("src/types/styles.d.ts", "dist/types/styles.d.ts");
