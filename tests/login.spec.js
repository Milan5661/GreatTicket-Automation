const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

// This line forces the test to start with a fresh, logged-out browser context
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login Functionality', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('should login successfully with valid credentials', async ({ page }) => {
        await loginPage.login('thapasalah11@gmail.com', '@Pokhara14');
        
        await expect(page).toHaveURL('https://greatticket.my/');
    });

    test('should show error with invalid credentials', async ({ page }) => {
        await loginPage.login('wrong@email.com', 'WrongPass123');
        const errorMsg = page.getByRole('alert'); 
        
        // Verify visibility and specific text content
        await expect(errorMsg).toBeVisible();
        await expect(errorMsg).toContainText('Invalid email or password');
    });

    test('should show validation error with empty fields', async ({ page }) => {
        // Just click login without filling anything
        await loginPage.loginButton.click();
        
        // Check for HTML5 validation or custom error
        const isInvalid = await loginPage.inputemail.evaluate((node) => node.validity.valueMissing);
        
        expect(isInvalid).toBeTruthy();
    });
});