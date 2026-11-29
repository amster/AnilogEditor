import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Reuse the CRA worker URL so existing registrations receive updates.
      filename: "service-worker.js",
      manifest: false,
      includeAssets: ["manifest.json", "favicon.png", "logo-128.png"],
    }),
  ],
  test: {
    environment: "jsdom",
  },
});
