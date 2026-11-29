import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site (pallaveekumari.github.io) is served from the root.
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["motion", "gsap", "lenis"],
        },
      },
    },
  },
});
