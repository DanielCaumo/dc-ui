import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    clearMocks: true,
    restoreMocks: true,
  },
  build: {
    // minify: false,
    lib: {
      entry: {
        index: "src/index.ts",
        button: "src/primitives/button/index.ts",
        "button.css": "src/foundations/entries/components/button.ts",
        styles: "src/foundations/entries/standalone.ts",
        tailwind: "src/foundations/entries/tailwind.ts",
        "dc-tokens.css": "src/foundations/entries/tokens.ts",
        "dc-themes.css": "src/foundations/entries/themes.ts",
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    cssCodeSplit: true,
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
