const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  
  // GLOBAL SETTINGS
  use: {
    // Note: Removed global headless:false from here to let projects decide
    storageState: 'playwright/.auth/user.json',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth.setup.js/,
      // Project-specific browser settings MUST be inside a 'use' block
      use: { 
        headless: true 
      },
      timeout: 60000,
    },
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        headless: true // Only the main tests will show the browser
      },
      dependencies: ['setup'],
    },
  ],
});