# Page Objects API Reference

Complete reference guide for all Page Object Models in the GreatTicket test automation project.

---

## Table of Contents
1. [LoginPage](#loginpage)
2. [HomePage](#homepage)
3. [GetTickets](#gettickets)

---

## LoginPage

**File**: `pages/LoginPage.js`

**Purpose**: Handles all interactions with the login page

### Constructor

```javascript
const loginPage = new LoginPage(page);
```

**Parameters**:
- `page` (Page) - Playwright page object

### Locators

| Locator | Type | Selector | Description |
|---------|------|----------|-------------|
| `FullUsername` | TextBox | `getByRole('textbox', { name: 'Name' })` | Full name input (registration) |
| `EmailInput` | Input | `getByPlaceholder('Email', { exact: true })` | Email input (registration) |
| `PasswordInput` | Input | Form-filtered password field | Password input (registration) |
| `checkBox` | Checkbox | `getByRole('checkbox')` | Terms agreement checkbox |
| `registerButton` | Button | `getByRole('button', { name: 'Register' })` | Registration button |
| `inputemail` | Input | `getByPlaceholder('Email Address')` | Email input (login) |
| `inputpassword` | Input | Form-filtered password field | Password input (login) |
| `loginButton` | Button | `getByRole('button', { name: 'Sign in' })` | Login button |

### Methods

#### navigate()

Navigates to the login page.

**Syntax**:
```javascript
await loginPage.navigate();
```

**Returns**: `Promise<void>`

**Example**:
```javascript
const loginPage = new LoginPage(page);
await loginPage.navigate();
```

---

#### login(email, password)

Performs login action with provided credentials.

**Syntax**:
```javascript
await loginPage.login(email, password);
```

**Parameters**:
- `email` (string) - User email address
- `password` (string) - User password

**Returns**: `Promise<void>`

**Example**:
```javascript
await loginPage.login('thapasalah11@gmail.com', '@Nepal12345');
```

**Notes**:
- Fills email and password fields
- Clicks the sign-in button
- Does not wait for navigation (handle in test)

---

### Usage Example

```javascript
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('login test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    // Navigate to login page
    await loginPage.navigate();
    
    // Perform login
    await loginPage.login('user@example.com', 'password123');
    
    // Verify successful login
    await expect(page).toHaveURL('https://greatticket.my/');
});
```

---

## HomePage

**File**: `pages/HomePage.js`

**Purpose**: Handles all interactions with the home page and event browsing

### Constructor

```javascript
const homePage = new HomePage(page);
```

**Parameters**:
- `page` (Page) - Playwright page object

### Locators

| Locator | Type | Selector | Description |
|---------|------|----------|-------------|
| `SeatLayout` | Button | `getByRole('button', { name: 'Seat Layout' })` | Seat layout button |
| `CloseButton` | Button | `getByRole('button', { name: 'Close' })` | Modal close button |
| `GetTickets` | Link | `getByRole('link', { name: 'Get Tickets' })` | Get tickets link |
| `logoutLink` | Link | `getByRole('link', { name: 'Logout' })` | Logout link |
| `preloader` | Element | `.preloader` | Loading overlay |

### Methods

#### waitForPageLoad()

Waits for the page to fully load by waiting for preloader to disappear.

**Syntax**:
```javascript
await homePage.waitForPageLoad();
```

**Returns**: `Promise<void>`

**Timeout**: 15 seconds

**Example**:
```javascript
await homePage.waitForPageLoad();
```

**Notes**:
- Waits for preloader to be hidden
- Waits for DOM content to load
- Catches timeout errors gracefully
- Should be called after navigation

---

#### goToEventDetail()

Navigates to the first event detail page.

**Syntax**:
```javascript
await homePage.goToEventDetail();
```

**Returns**: `Promise<void>`

**Timeout**: 15 seconds for element visibility

**Example**:
```javascript
await homePage.goToEventDetail();
await expect(page).toHaveURL(/.*event-detail.*/);
```

**Implementation Details**:
- Waits for page to load first
- Finds first event link with `a[href*="event-detail"]`
- Uses force click to bypass overlays
- Waits for navigation to complete

**Notes**:
- Uses `force: true` to bypass preloader
- Selector targets event title/image links
- Does not target "Get Ticket" hash links

---

#### viewSeatLayout()

Opens the seat layout modal if available.

**Syntax**:
```javascript
const success = await homePage.viewSeatLayout();
```

**Returns**: `Promise<boolean>`
- `true` - Seat layout modal opened successfully
- `false` - Seat layout button not available

**Timeout**: 10 seconds

**Example**:
```javascript
const seatLayoutShown = await homePage.viewSeatLayout();
if (seatLayoutShown) {
    console.log('Seat layout displayed');
}
```

**Notes**:
- Checks if button exists before clicking
- Returns false if button not found
- Waits for close button to appear after opening

---

#### closeSeatLayout()

Closes the seat layout modal.

**Syntax**:
```javascript
await homePage.closeSeatLayout();
```

**Returns**: `Promise<void>`

**Example**:
```javascript
await homePage.viewSeatLayout();
await homePage.closeSeatLayout();
```

**Notes**:
- Should only be called after `viewSeatLayout()` returns true
- Clicks the close button in the modal

---

#### goToTicketSelection()

Navigates to ticket selection page.

**Syntax**:
```javascript
await homePage.goToTicketSelection();
```

**Returns**: `Promise<void>`

**Example**:
```javascript
await homePage.goToTicketSelection();
```

**Notes**:
- Clicks the "Get Tickets" link
- Does not wait for navigation

---

#### logout()

Performs logout action.

**Syntax**:
```javascript
await homePage.logout();
```

**Returns**: `Promise<void>`

**Example**:
```javascript
await homePage.logout();
await expect(page).toHaveURL(/.*login.*/);
```

**Implementation Details**:
- Waits for page to load first
- Uses force click to bypass overlays
- Does not wait for navigation

**Notes**:
- Always call `waitForPageLoad()` before logout
- Use `force: true` to bypass preloader

---

### Usage Example

```javascript
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');

test('home page test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    
    // Login
    await loginPage.navigate();
    await loginPage.login('user@example.com', 'password');
    
    // Wait for home page to load
    await homePage.waitForPageLoad();
    
    // Navigate to event detail
    await homePage.goToEventDetail();
    await expect(page).toHaveURL(/.*event-detail.*/);
    
    // View seat layout if available
    const seatLayoutShown = await homePage.viewSeatLayout();
    if (seatLayoutShown) {
        await homePage.closeSeatLayout();
    }
    
    // Go back to home
    await page.goto('https://greatticket.my/');
    await homePage.waitForPageLoad();
    
    // Logout
    await homePage.logout();
});
```

---

## GetTickets

**File**: `pages/GetTickets.js`

**Purpose**: Handles ticket-related interactions

**Status**: ⚠️ Incomplete implementation

### Constructor

```javascript
const getTickets = new GetTickets(page);
```

**Parameters**:
- `page` (Page) - Playwright page object

### Locators

| Locator | Type | Selector | Description |
|---------|------|----------|-------------|
| `AboutUs` | Button | `getByRole('button', { name: 'About Us' })` | About Us button |
| `BuyTicket` | Button | `getByRole('button', { name: 'Get Ticket' })` | Get Ticket button |

### Methods

**Note**: No methods are currently implemented in this page object.

### Usage Example

```javascript
const { GetTickets } = require('../pages/GetTickets');

// Constructor only - no methods available yet
const getTickets = new GetTickets(page);
```

---

## Common Patterns

### Pattern 1: Login and Navigate

```javascript
const loginPage = new LoginPage(page);
const homePage = new HomePage(page);

await loginPage.navigate();
await loginPage.login('email@example.com', 'password');
await expect(page).toHaveURL('https://greatticket.my/');
await homePage.waitForPageLoad();
```

### Pattern 2: Event Browsing

```javascript
const homePage = new HomePage(page);

await homePage.waitForPageLoad();
await homePage.goToEventDetail();
await expect(page).toHaveURL(/.*event-detail.*/);
```

### Pattern 3: Modal Interaction

```javascript
const homePage = new HomePage(page);

const modalShown = await homePage.viewSeatLayout();
if (modalShown) {
    // Interact with modal
    await homePage.closeSeatLayout();
}
```

### Pattern 4: Complete Flow

```javascript
const loginPage = new LoginPage(page);
const homePage = new HomePage(page);

// Login
await loginPage.navigate();
await loginPage.login('email@example.com', 'password');
await homePage.waitForPageLoad();

// Browse
await homePage.goToEventDetail();
await page.goto('https://greatticket.my/');
await homePage.waitForPageLoad();

// Logout
await homePage.logout();
```

---

## Best Practices

### 1. Always Wait for Page Load

```javascript
// ✅ Good
await homePage.waitForPageLoad();
await homePage.goToEventDetail();

// ❌ Bad
await homePage.goToEventDetail(); // May fail due to preloader
```

### 2. Handle Optional Elements

```javascript
// ✅ Good
const seatLayoutShown = await homePage.viewSeatLayout();
if (seatLayoutShown) {
    await homePage.closeSeatLayout();
}

// ❌ Bad
await homePage.viewSeatLayout();
await homePage.closeSeatLayout(); // May fail if button doesn't exist
```

### 3. Verify Navigation

```javascript
// ✅ Good
await homePage.goToEventDetail();
await expect(page).toHaveURL(/.*event-detail.*/);

// ❌ Bad
await homePage.goToEventDetail();
// No verification
```

### 4. Use Force Clicks When Needed

```javascript
// Already implemented in page objects
await element.click({ force: true }); // Bypasses overlays
```

---

## Error Handling

### Timeout Errors

```javascript
// Increase test timeout
test('my test', async ({ page }) => {
    test.setTimeout(120000);
    // Test code...
});
```

### Element Not Found

```javascript
// Check element exists before interaction
const count = await element.count();
if (count > 0) {
    await element.click();
}
```

### Preloader Issues

```javascript
// Always wait for page load
await homePage.waitForPageLoad();
```

---

## Extending Page Objects

### Adding New Methods

```javascript
class HomePage {
    // Existing code...
    
    async newMethod() {
        await this.waitForPageLoad();
        // Method implementation
    }
}
```

### Adding New Locators

```javascript
class HomePage {
    constructor(page) {
        this.page = page;
        // Existing locators...
        this.newElement = page.locator('selector');
    }
}
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 2026 | Initial API documentation |

---

**Last Updated**: February 2026  
**Playwright Version**: 1.58.1
