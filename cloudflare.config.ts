import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "auditseo-site-oficial",
    compatibilityDate: "2026-12-09",
    entrypoint: "src/server.ts",
    observability: {
      enabled: true,
    },
  },
});
