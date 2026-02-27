class HomePage {
    constructor(page) {
        this.page = page;
        this.SeatLayout = page.getByRole('button', { name: 'Seat Layout' });
        this.CloseButton = page.getByRole('button', { name: 'Close' });
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        // Targeted the lottie container from your snapshot
        this.preloader = page.locator('.lottie-animation-container');
    }

    async waitForPageLoad() {
        // Fail fast if preloader stays visible; don't catch/swallow the error
        if (await this.preloader.count() > 0) {
            await this.preloader.waitFor({ state: 'hidden', timeout: 30000 });
        }
        await this.page.waitForLoadState('load');
    }

    async logout() {
        await this.waitForPageLoad();
        
        // Wait for navigation and click simultaneously to avoid race conditions
        await Promise.all([
            this.page.waitForURL(/.*login.*/), 
            this.logoutLink.click() // Removed { force: true }
        ]);
    }

    async goToEventDetail() {
        await this.waitForPageLoad();
        const eventLink = this.page.locator('a[href*="event-detail"]').first();
        await eventLink.scrollIntoViewIfNeeded();
        await eventLink.click();
    }

    async viewSeatLayout() {
        await this.waitForPageLoad();
        if (await this.SeatLayout.count() === 0) return false;

        await this.SeatLayout.click();
        await this.CloseButton.waitFor({ state: 'visible' });
        return true;
    }

    async closeSeatLayout() {
        await this.CloseButton.click();
        await this.CloseButton.waitFor({ state: 'hidden' });
    }
}

module.exports = { HomePage };