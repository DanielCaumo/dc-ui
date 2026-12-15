import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
        "button.css": "src/styles/entries/components/button.ts",
        styles: "src/styles/entries/standalone.ts",
        tailwind: "src/styles/entries/tailwind.ts",
        "dc-tokens.css": "src/styles/entries/tokens.ts",
        "dc-themes.css": "src/styles/entries/themes.ts",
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
