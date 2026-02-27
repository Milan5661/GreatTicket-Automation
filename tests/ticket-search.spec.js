const { test, expect } = require('@playwright/test');

/**
 * CATEGORY EVENT COUNTER TEST
 * * Pre-requisite: This test assumes 'storageState' is configured in playwright.config.js
 * so that the user is automatically logged in via the auth.setup.js file.
 */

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
            
            // 1. Navigate directly to the category URL
            // Using 'domcontentloaded' is faster for data-heavy search pages
            await page.goto(`https://greatticket.my/search-events?category=${category.id}`, {
                waitUntil: 'domcontentloaded' 
            });

            // 2. Define the locator for the event cards
            const eventCards = page.locator('.events-section .card, .event-item, a:has-text("Details")');
            
            // 3. Wait for the content to load
            // We wait for either the first card to appear OR the "No events found" state
            // This prevents the counter from running while the page is still blank
            await test.step('Wait for events to load', async () => {
                const resultsFound = await page.locator('body').textContent();
                if (resultsFound.includes('No events found')) {
                    console.log(`Category "${category.name}": 0 events found.`);
                } else {
                    // Wait up to 5 seconds for at least one card to be visible
                    await expect(eventCards.first()).toBeVisible({ timeout: 5000 }).catch(() => {
                        console.log(`⚠️ Timeout: No cards visible for ${category.name}`);
                    });
                }
            });

            // 4. Perform the count
            const count = await eventCards.count();
            
            // 5. Output and Final Assertions
            console.log(`Result: Found ${count} events in ${category.name}`);
            
            // Verify URL is correct
            await expect(page).toHaveURL(new RegExp(`category=${category.id}`));
        });
    }
});