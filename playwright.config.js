import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
  use: {
    browserName: "chromium",
    // For machines with a Chromium build that does not match this Playwright version.
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
