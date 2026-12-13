const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./werkzeuge/browser",
  use: { baseURL: "http://127.0.0.1:18749", viewport: { width: 1280, height: 800 } },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } }
  ],
  webServer: {
    command: "python3 -m http.server 18749 --bind 127.0.0.1",
    url: "http://127.0.0.1:18749",
    reuseExistingServer: false
  },
  reporter: "list"
});
