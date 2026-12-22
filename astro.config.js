import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://asahisuenaga.com",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [preact(), sitemap()],
});