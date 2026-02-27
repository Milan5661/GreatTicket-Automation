const { test, expect } = require('@playwright/test');

    
test.describe('Event Detail API', () => {
test('should login successfully via API', async ({ request }) => {
    
    const response = await request.post('https://greatticket.my/api/login', {
        data: {
            email: 'thapasalah11@gmail.com',
            password: '@Pokhara14'
        }
    });

    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.success).toBe(true);
    
    expect(body.data).toHaveProperty('access_token'); 
    console.log('Login successful! Token received.');
});

test('should return error for invalid login credentials', async ({ request }) => {
    const response = await request.post('https://greatticket.my/api/login', {
        data: {
            email: 'wronguser@gmail.com',
            password: 'WrongPassword123'
        }
    });

    expect(response.status()).toBe(401);

    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.message).toContain("Credentials doesn't match");
});

test('should fetch event list via API', async ({ request }) => {
    const response = await request.get('https://greatticket.my/api/events');
    expect(response.ok()).toBeTruthy();
    
    const body = await response.json();

    const events = body.data.events; 

    expect(Array.isArray(events), 'Expected body.data.events to be an array').toBeTruthy();
    
    if (events.length > 0) {
        console.log(`Success! Found ${events.length} events.`);
        console.log('First Event Title:', events[0].title);
        
        expect(events[0]).toHaveProperty('id');
        expect(events[0]).toHaveProperty('title');
    } else {
        console.warn('The API worked, but the events list is currently empty.');
    }
});

test('should fetch specific event details using a dynamic ID', async ({ request }) => {
       
        const listResponse = await request.get('https://greatticket.my/api/events');
        const listBody = await listResponse.json();
        const firstEventId = listBody.data.events[0].id;
        console.log(`Testing with Event ID: ${firstEventId}`);

      
        const detailResponse = await request.get(`https://greatticket.my/api/events/${firstEventId}`);
         
        expect(detailResponse.ok()).toBeTruthy();
        
        const detailBody = await detailResponse.json();
        
        const eventDetail = detailBody.data; 
        expect(eventDetail.id).toBe(firstEventId);
        
        expect(eventDetail).toHaveProperty('description');
        expect(eventDetail).toHaveProperty('vennue');
        
        console.log(`Success! Verified details for: ${eventDetail.title}`);
    });
test('should fetch results from the actual search page', async ({ request }) => {

    const response = await request.get('https://greatticket.my/search-events?category=11', {
        headers: {
            'Accept': 'text/html,application/xhtml+xml', 
        }
    }); 

    console.log(`Search Page Status: ${response.status()}`);
    expect(response.status()).toBe(200);

    const html = await response.text();

    if (html.includes('Concert')) {
        console.log('Success! Found Concert events on the search results page.');
    }
});

test('should select a category using the real select element', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://greatticket.my/events');

    
    const selectDropdown = page.locator('select[name="category"]');
    
    
    await selectDropdown.selectOption('11');
    

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/category=11/);
    console.log('UI Search successfully triggered for Concerts!');
});
});

