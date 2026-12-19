import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set VITE_BASE=/JASS-Technology/ when building for GitHub Pages.
declare const process: { env: Record<string, string | undefined> };

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
  build: { chunkSizeWarningLimit: 800 },
});
