test('should login successfully via API', async ({ request }) => {
    const response = await request.post('https://greatticket.my/api/login', {
        data: {
            email: process.env.TEST_EMAIL, // Updated
            password: process.env.TEST_PASSWORD // Updated
        }
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data).toHaveProperty('access_token'); 
});