const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'https://greatticket.my',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // 1. Setup project to handle authentication
    { 
      name: 'setup', 
      testMatch: /auth\.setup\.js/ 
    },

    // 2. Main test project that uses the authenticated state
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Use the state saved by auth.setup.js
        storageState: 'playwright/.auth/user.json', 
      },
      dependencies: ['setup'],
    },

    // 3. Mobile tests (optional but recommended for your responsive audit)
    {
      name: 'Mobile Safari',
      use: { 
        ...devices['iPhone 13'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});