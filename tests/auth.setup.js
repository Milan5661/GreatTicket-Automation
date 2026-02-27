const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    if (!fs.existsSync('playwright/.auth')) {
        fs.mkdirSync('playwright/.auth', { recursive: true });
    }

    // Best Practice: Use 'domcontentloaded' to avoid waiting for heavy animations
    // and increase the timeout for the setup phase
    await page.goto('https://greatticket.my/login', { 
        waitUntil: 'domcontentloaded', 
        timeout: 60000 
    });

    // Check if we are already logged in (e.g., if a session persisted)
    const logoutLink = page.getByRole('link', { name: 'Logout' });
    
    if (await logoutLink.isHidden()) {
        await page.fill('input[name="email"]', 'thapasalah11@gmail.com');
        await page.fill('input[name="password"]', '@Pokhara14');
        await page.click('button[type="submit"]');

        // Verify login was successful before saving
        await expect(logoutLink).toBeVisible({ timeout: 15000 });
    }

    await page.context().storageState({ path: authFile });
    console.log('✅ Authentication state saved.');
});