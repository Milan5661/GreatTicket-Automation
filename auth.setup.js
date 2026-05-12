const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    if (!fs.existsSync('playwright/.auth')) {
        fs.mkdirSync('playwright/.auth', { recursive: true });
    }

    await page.goto('https://greatticket.my/login', { 
        waitUntil: 'domcontentloaded', 
        timeout: 60000 
    });

    const logoutLink = page.getByRole('link', { name: 'Logout' });
    
    if (await logoutLink.isHidden()) {
        // Use environment variables injected by GitHub Actions
        await page.fill('input[name="email"]', process.env.TEST_EMAIL);
        await page.fill('input[name="password"]', process.env.TEST_PASSWORD);
        await page.click('button[type="submit"]');

        await expect(logoutLink).toBeVisible({ timeout: 15000 });
    }

    await page.context().storageState({ path: authFile });
    console.log('✅ Authentication state saved.');
});