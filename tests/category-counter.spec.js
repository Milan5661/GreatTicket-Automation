const { test, expect } = require('@playwright/test');

test.describe('Category Event Counter', () => {

    const categories = [
        { id: '10', name: 'Sports' },
        { id: '11', name: 'Concert' },
        { id: '12', name: 'Seminar' },
        { id: '13', name: 'Talk Show' },
        { id: '14', name: 'Live Show' },
        { id: '17', name: 'Cinema' }
    ];

    for (const category of categories) {
        test(`Count events for category: ${category.name}`, async ({ page }) => {
            // Navigate directly to the search page
            await page.goto(`https://greatticket.my/search-events?category=${category.id}`, {
                waitUntil: 'domcontentloaded' 
            });

            // Target the event cards/links
            const eventCards = page.locator('.events-section .card, .event-item, a:has-text("Details")');
            
            // Wait for content to settle
            await expect(eventCards.first()).toBeVisible({ timeout: 5000 }).catch(() => {
                console.log(`No cards visible for ${category.name}`);
            });

            const count = await eventCards.count();
            console.log(` Category "${category.name}": Found ${count} events.`);

            await expect(page).toHaveURL(new RegExp(`category=${category.id}`));
        });
    }
});