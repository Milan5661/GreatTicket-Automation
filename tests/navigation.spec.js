const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Navigation Tests', () => {
    // We no longer need LoginPage here because we log in via API in auth.setup.js
    let homePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);

        // Directly navigate to the home page
        // The browser is already logged in thanks to storageState in config
        await page.goto('https://greatticket.my/',{ waitUntil: 'domcontentloaded' });
        const preloader = page.locator('.lottie-animation-container');
        if (await preloader.count() > 0) {
            await preloader.waitFor({ state: 'hidden', timeout: 30000 });
        }
       
        await homePage.waitForPageLoad();
    });

    test('should navigate to event details page', async ({ page }) => {
        await homePage.goToEventDetail();
        await expect(page).toHaveURL(/.*event-detail.*/);
    });

    test('should open and close seat layout model if available', async ({ page }) => {
        test.setTimeout(90000);
        await homePage.goToEventDetail();
        
        const seatLayoutShown = await homePage.viewSeatLayout();

        if (seatLayoutShown) {
            await expect(homePage.CloseButton).toBeVisible();
            await homePage.closeSeatLayout();
            await expect(homePage.CloseButton).not.toBeVisible();
        }
    });

    test('should logout successfully', async ({ page }) => {
        // This test is still important to verify the logout functionality manually
        await homePage.logout();
        
        // Use a regex to be flexible with the URL
        await expect(page).toHaveURL(/.*login.*/, { timeout: 20000 }); 
        
        const logoutLink = page.getByRole('link', { name: 'Logout' });
        await expect(logoutLink).not.toBeVisible();
        
        console.log('✓ Logout successful: Session cleared');
    });

    test('should display event information on home page', async ({ page }) => {
        // Checking for event links visibility
        const eventLinks = page.locator('a[href*="event-detail"]').first();
        await expect(eventLinks).toBeVisible({ timeout: 10000 });
    });
});






