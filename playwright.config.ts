import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.e2e.ts",
  use: { baseURL },
  webServer: {
    command:
      "npm run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
