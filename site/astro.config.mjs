// toybox.therealcat.ai · Astro config. A static site: every page is built ahead of time and
// served as files by Caddy on Fly (same shape as bedtime.therealcat.ai).
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://toybox.therealcat.ai",
  output: "static",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
