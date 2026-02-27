const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Navigation Tests', () => {
    let homePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        
        // Navigate and use the POM method to handle the preloader
        await page.goto('https://greatticket.my/');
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
        // The logout method now handles the navigation wait internally
        await homePage.logout();
        
        // Final assertions
        await expect(page).toHaveURL(/.*login.*/); 
        await expect(homePage.logoutLink).not.toBeVisible();
    });

    test('should display event information on home page', async ({ page }) => {
        const eventLink = page.locator('a[href*="event-detail"]').first();
        await expect(eventLink).toBeVisible();
    });
});