import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mimora.dev",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          fa: "fa",
        },
      },
    }),
  ],
  compressHTML: true,
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
});
