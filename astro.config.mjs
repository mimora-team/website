import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mimora.dev",
  integrations: [sitemap()],
  compressHTML: true,
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
});
