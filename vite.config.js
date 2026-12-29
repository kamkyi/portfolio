import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
  cacheDir: ".vite-cache",
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,
    exclude: /node_modules/,
  },
  build: { outDir: "build", emptyOutDir: true },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    css: true,
  },
});
