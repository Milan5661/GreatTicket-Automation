const { test, expect, devices } = require('@playwright/test');

const testDevices = [
    { name: 'iPhone 13', config: devices['iPhone 13'] },
    { name: 'Desktop Chrome', config: { viewport: { width: 1280, height: 720 } } },
    { name: 'Galaxy S9+', config: devices['Galaxy S9+'] }
];

test.describe('Responsive Layout Audit', () => {
    
    for (const device of testDevices) {
        test(`Verify search layout on ${device.name}`, async ({ browser }) => {
        
            const context = await browser.newContext({ ...device.config });
            const page = await context.newPage();

            await page.goto('https://greatticket.my/events',{
                waitUntil:'domcontentloaded',
                timeout:60000
            });

            const searchForm = page.locator('.search-form');
            await expect(searchForm).toBeVisible();

            const categorySelect = page.locator('select[name="category"]');
            await expect(categorySelect).toBeAttached();

            console.log(`✓ ${device.name}: Layout is responsive and functional.`);
            await context.close();
        });
    }
});