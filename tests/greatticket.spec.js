const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');

test.use({ storageState: { cookies: [], origins: [] } });
test('complete user flow - login, view event, and logout', async ({ page }) => {
    
    test.setTimeout(90000); 

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

  
    await loginPage.navigate();
    await loginPage.login('thapasalah11@gmail.com', '@Pokhara14');
    
    await expect(homePage.logoutLink).toBeVisible({ timeout: 15000 });
    await expect(page).toHaveURL('https://greatticket.my/');

    await homePage.waitForPageLoad();
    await homePage.goToEventDetail();
    await expect(page).toHaveURL(/.*event-detail.*/);
    
    // Seat Layout Logic
    const seatLayoutShown = await homePage.viewSeatLayout();
    if (seatLayoutShown) {
        await homePage.closeSeatLayout();
    }

    await page.goto('https://greatticket.my/');
    await homePage.waitForPageLoad();

    await homePage.logout();
    
    await expect(page).toHaveURL(/.*login|https:\/\/greatticket.my\//);
    await expect(homePage.logoutLink).toBeHidden();
});