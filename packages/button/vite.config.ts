import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { libInjectCss } from "vite-plugin-lib-inject-css";

export default defineConfig({
  plugins: [react(), libInjectCss()],

  build: {
    lib: {
      entry: {
        index: "src/index.ts",
        components: "src/components/index.ts",
        primitives: "src/primitives/index.ts",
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
