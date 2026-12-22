import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: {
        foundations: "src/entries/foundations.css",
        fonts: "src/entries/fonts.css",
        tailwind: "src/entries/tailwind.css",
        "themes/ocean": "src/entries/themes/ocean.css",
        react: "src/react/index.ts",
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
