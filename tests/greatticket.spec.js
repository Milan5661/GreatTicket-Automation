const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');

// Force this specific test to start logged out, ignoring the global auth setup
test.use({ storageState: { cookies: [], origins: [] } });

test('complete user flow - login, view event, and logout', async ({ page }) => {
    // Increase timeout for the whole flow if the site is slow
    test.setTimeout(90000); 

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // 1. Login Phase
    await loginPage.navigate();
    await loginPage.login('thapasalah11@gmail.com', '@Pokhara14');
    
    // Verify successful login by checking for the logout link instead of just the URL
    await expect(homePage.logoutLink).toBeVisible({ timeout: 15000 });
    await expect(page).toHaveURL('https://greatticket.my/');

    // 2. Event Interaction Phase
    await homePage.waitForPageLoad();
    await homePage.goToEventDetail();
    await expect(page).toHaveURL(/.*event-detail.*/);
    
    // Seat Layout Logic
    const seatLayoutShown = await homePage.viewSeatLayout();
    if (seatLayoutShown) {
        await homePage.closeSeatLayout();
    }

    // 3. Cleanup & Logout Phase
    // Navigating back to home via URL is fine, but clicking the 'Home' link is more "user-like"
    await page.goto('https://greatticket.my/');
    await homePage.waitForPageLoad();

    await homePage.logout();
    
    // Final Assertions: Ensure we are back at login or the public home page
    // and the logout link is gone.
    await expect(page).toHaveURL(/.*login|https:\/\/greatticket.my\//);
    await expect(homePage.logoutLink).toBeHidden();
});