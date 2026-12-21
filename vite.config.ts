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
        // JavaScript entrypoints
        index: "src/entries/index.ts",
        button: "src/entries/components/button.ts",

        // CSS entrypoints
        all: "src/entries/all.css",
        foundations: "src/entries/foundations.css",
        fonts: "src/entries/fonts.css",
        "button.css": "src/components/button/button.css",
      },

      formats: ["es"],

      fileName: (_format, entryName) => `${entryName}.js`,
    },

    cssCodeSplit: true,

    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],

      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith(".css")) {
            return "[name][extname]";
          }

          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
