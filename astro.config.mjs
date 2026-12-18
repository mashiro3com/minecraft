import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://minecraft.mashiro3.com",
  output: "static",
  trailingSlash: "never",
  build: { format: "preserve", inlineStylesheets: "always" },
  prefetch: false,
});
