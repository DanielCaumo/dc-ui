import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: {
        foundations: "src/entries/foundations.css",
        fonts: "src/entries/fonts.css",
        tailwind: "src/entries/tailwind.css",
        "themes/ocean": "src/entries/themes/ocean.css",
      },

      formats: ["es"],

      fileName: (_format, entryName) => `${entryName}.js`,
    },

    cssCodeSplit: true,

    rollupOptions: {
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
