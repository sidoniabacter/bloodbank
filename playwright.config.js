// Configures Playwright's test directory, base URL, and web server.

const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  // Find browser tests in the tests/ folder.
  testDir: "./tests",
  // Resolve relative page URLs from the local Vite address.
  use: {
    baseURL: "http://127.0.0.1:4174",
  },
  // Start Vite for the test run and reuse it locally when possible.
  webServer: {
    command: "corepack yarn dev --host 127.0.0.1 --port 4174 --strictPort",
    url: "http://127.0.0.1:4174/login.html",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
