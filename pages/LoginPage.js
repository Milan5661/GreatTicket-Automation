const {expect}= require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;
        
        // Use more stable locators based on the specific GreatTicket login form
        this.inputemail = page.locator('input[type="email"], input[name="email"]').first();
        
        // Using a direct placeholder or type is safer than complex form filters
        this.inputpassword = page.locator('input[type="password"]').first();
        
        this.loginButton = page.getByRole('button', { name: /Sign in|Login/i });
        
        // Preloader locator (reuse from your HomePage logic)
        this.preloader = page.locator('.lottie-animation-container');

        this.errorMessage = page.getByRole('alert');
    }

    async navigate() {
        await this.page.goto('https://greatticket.my/login');
        // Critical: Wait for the preloader to clear before returning
        if (await this.preloader.count() > 0) {
            await this.preloader.waitFor({ state: 'hidden', timeout: 30000 });
        }
    }
async login(emaill, passl) {
    // Ensure we aren't redirected away before interacting
    await expect(this.inputemail).toBeVisible({ timeout: 10000 });

    // Playwright best practice: fill() automatically clears the field 
    // unless you specifically need to test the 'clear' action.
    if (emaill) await this.inputemail.fill(emaill);
    if (passl) await this.inputpassword.fill(passl);
    
    await this.loginButton.click();
}
}

module.exports = { LoginPage };