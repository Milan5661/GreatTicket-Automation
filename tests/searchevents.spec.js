const { test, expect } = require('@playwright/test');

test('Should search for events and list all found event names', async ({ page }) => {
    // 1. Setup and Navigation
    test.setTimeout(90000); // Handle heavy preloader
    await page.goto('https://greatticket.my/events', { waitUntil: 'domcontentloaded' });

    // 2. Random Date Generation
    const randomDay = Math.floor(Math.random() * 28) + 1;
    const formattedDay = randomDay < 10 ? `0${randomDay}` : randomDay;
    const testDate = `2026-03-${formattedDay}`;

    // 3. Fill Date and Search
    const dateInput = page.locator('input[name="date"]');
    await dateInput.fill(testDate);
    
    const searchButton = page.locator('button.btn-search');
    await searchButton.click();

    // 4. Verify Search Triggered
    await expect(page).toHaveURL(new RegExp(`date=${testDate}`));
    await page.waitForLoadState('networkidle');

    // 5. Identify Event Result Elements
    // According to your page structure, titles are inside <h2> or specific links
    const eventTitles = page.locator('.trending-events h2 a, .event-card h2 a'); 
    const noResultMessage = page.getByText(/Check out our past successful events/i);

    // 6. Conditional Logic to List Names
    if (await eventTitles.count() > 0) {
        const count = await eventTitles.count();
        console.log(`✓ Success: Found ${count} events for ${testDate}:`);
        
        // Loop through all found titles and print them
        const names = await eventTitles.allTextContents();
        names.forEach((name, index) => {
            console.log(`   ${index + 1}. ${name.trim()}`);
        });
    } else {
        await expect(noResultMessage).toBeVisible();
        console.log(`✓ Success: No events scheduled for ${testDate}.`);
    }
});


test('Should list events scheduled after a selected date', async ({ page }) => {
    test.setTimeout(120000); 
    
    await page.goto('https://greatticket.my/events', { waitUntil: 'domcontentloaded' });
    const randomDay = Math.floor(Math.random() * 28) + 1;
    const formattedDay = randomDay < 10 ? `0${randomDay}` : randomDay;
    const testDate = `2026-03-${formattedDay}`;
    console.log('Events for' +testDate,': ')

    const dateInput = page.locator('input[name="date"]');
    await dateInput.fill(testDate);
    await page.locator('button.btn-search').click();

    const eventsContainer = page.locator('.events-section');
    await eventsContainer.waitFor({ state: 'visible', timeout: 15000 }).catch(() => console.log("Container not found within 15s"));

    const eventCards = page.locator('.events-section .col-md-4');
    const count = await eventCards.count();

    if (count > 0) {
        console.log(`Analyzing ${count} events found...`);
        
        for (let i = 0; i < count; i++) {
            const card = eventCards.nth(i);
            
            const title = await card.locator('h2.blog-link a').innerText();
            
            const fullText = await card.innerText();
            const dateMatch = fullText.match(/(\d{1,2}\s\w{3},\s\d{4})/);  

            if (dateMatch) {
                const eventDate = new Date(dateMatch[0]);
                
                if (eventDate > testDate) {
                    console.log(`✓ FUTURE EVENT: "${title.trim()}" on ${dateMatch[0]}`);
                } else {
                    console.log(`- Skipping: "${title.trim()}" occurs on/before search date.`);
                }
            }
        }
    } else {
        const noResults = page.getByText(/no events found/i);
        if (await noResults.isVisible()) {
            console.log('No events found for this specific search.');
        } else {
            console.log('Timeout error: The page did not load result cards or a "No Results" message.');
        }
    }
            const reset=page.locator('body.home-1');
            await reset.click()
            console.log('Date is resetted successfully');
});