# GreatTicket Test Automation - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Setup Instructions](#setup-instructions)
5. [Test Execution](#test-execution)
6. [Page Object Model (POM)](#page-object-model-pom)
7. [Test Suites](#test-suites)
8. [Configuration](#configuration)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)

---

## Project Overview

This is an automated testing suite for the **GreatTicket** website (https://greatticket.my), built using Playwright with JavaScript. The project follows the Page Object Model (POM) design pattern for maintainability and scalability.

### Purpose
- Automate regression testing for GreatTicket website
- Validate login functionality
- Test navigation flows
- Verify ticket search and filtering features
- Ensure user workflows function correctly

### Test Credentials
- **Email**: thapasalah11@gmail.com
- **Password**: @Nepal12345

---

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | Latest | JavaScript runtime |
| Playwright | ^1.58.1 | Browser automation framework |
| JavaScript | ES6+ | Programming language |
| CommonJS | - | Module system |

---

## Project Structure

```
GreatTicket/
│
├── .github/                          # GitHub workflows and configurations
├── .vscode/                          # VS Code settings
├── node_modules/                     # Dependencies
│
├── pages/                            # Page Object Models
│   ├── LoginPage.js                 # Login page interactions
│   ├── HomePage.js                  # Home page interactions
│   └── GetTickets.js                # Ticket page interactions
│
├── tests/                            # Test specifications
│   ├── login.spec.js                # Login tests (4 tests)
│   ├── navigation.spec.js           # Navigation tests (4 tests)
│   ├── ticket-search.spec.js        # Ticket search flow (1 test)
│   └── greatticket.spec.js          # Complete user flow (1 test)
│
├── test-results/                     # Test execution results
│   └── .last-run.json               # Last test run metadata
│
├── playwright-report/                # HTML test reports
│   └── index.html                   # Report dashboard
│
├── playwright.config.js              # Playwright configuration
├── package.json                      # Project dependencies
├── package-lock.json                 # Locked dependencies
├── .gitignore                        # Git ignore rules
│
└── Documentation Files
    ├── README.md                     # Quick start guide
    ├── NAVIGATION_TEST_CASES.md      # Navigation test documentation
    ├── PARALLEL_VS_SEQUENTIAL.md     # Execution strategy guide
    └── PROJECT_DOCUMENTATION.md      # This file
```

---

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)
- Git (optional)

### Installation Steps

1. **Clone or download the project**
   ```bash
   cd GreatTicket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Verify installation**
   ```bash
   npx playwright --version
   ```

---

## Test Execution

### Basic Commands

#### Run all tests
```bash
npm test
```

#### Run tests with browser visible (headed mode)
```bash
npm run test:headed
```

#### Run tests in interactive UI mode
```bash
npm run test:ui
```

#### Run specific test file
```bash
npx playwright test tests/login.spec.js
```

### Test Suite Commands

| Command | Description | Tests Count |
|---------|-------------|-------------|
| `npm run test:login` | Login functionality tests | 4 tests |
| `npm run test:navigation` | Navigation flow tests | 4 tests |
| `npx playwright test tests/ticket-search.spec.js` | Ticket search flow | 1 test |
| `npx playwright test tests/greatticket.spec.js` | Complete user flow | 1 test |

### Debug and Reporting

#### Debug mode (step-by-step execution)
```bash
npm run test:debug
```

#### View HTML report
```bash
npm run test:report
```

#### Run specific test by name
```bash
npx playwright test -g "should login successfully"
```

#### Run tests in specific browser
```bash
npx playwright test --project=chromium
```

---

## Page Object Model (POM)

### What is POM?
Page Object Model is a design pattern that creates an object repository for web elements. Each page of the application has a corresponding page class that contains methods to interact with that page.

### Benefits
- **Maintainability**: Changes in UI require updates in one place only
- **Reusability**: Page methods can be reused across multiple tests
- **Readability**: Tests are more readable and easier to understand
- **Reduced code duplication**: Common actions are centralized

### Page Objects in This Project

#### 1. LoginPage.js
**Location**: `pages/LoginPage.js`

**Purpose**: Handles all login page interactions

**Locators**:
- `EmailInput`: Email address input field
- `PasswordInput`: Password input field
- `loginButton`: Sign in button

**Methods**:
```javascript
navigate()              // Navigate to login page
login(email, password)  // Perform login action
```

**Usage Example**:
```javascript
const loginPage = new LoginPage(page);
await loginPage.navigate();
await loginPage.login('user@example.com', 'password');
```

---

#### 2. HomePage.js
**Location**: `pages/HomePage.js`

**Purpose**: Handles home page and event browsing interactions

**Locators**:
- `SeatLayout`: Seat layout button
- `CloseButton`: Modal close button
- `GetTickets`: Get tickets link
- `logoutLink`: Logout link
- `preloader`: Loading overlay

**Methods**:
```javascript
waitForPageLoad()       // Wait for preloader to disappear
goToEventDetail()       // Navigate to first event detail page
viewSeatLayout()        // Open seat layout modal
closeSeatLayout()       // Close seat layout modal
goToTicketSelection()   // Navigate to ticket selection
logout()                // Perform logout
```

**Usage Example**:
```javascript
const homePage = new HomePage(page);
await homePage.waitForPageLoad();
await homePage.goToEventDetail();
```

---

#### 3. GetTickets.js
**Location**: `pages/GetTickets.js`

**Purpose**: Handles ticket-related interactions

**Locators**:
- `AboutUs`: About Us button
- `BuyTicket`: Get Ticket button

---

## Test Suites

### 1. Login Tests (login.spec.js)
**Status**: ✅ All Passing (4/4 tests)

**Test Cases**:

| Test Name | Description | Expected Result |
|-----------|-------------|-----------------|
| should login successfully with valid credentials | Tests successful login | Redirects to home page |
| should show error with invalid credentials | Tests error handling | Error message displayed |
| should not login with empty credentials | Tests validation | Stays on login page |
| should navigate to login page successfully | Tests page load | Login page loads correctly |

**Execution Time**: ~30-40 seconds

**Command**:
```bash
npm run test:login
```

---

### 2. Navigation Tests (navigation.spec.js)
**Status**: ✅ All Passing (4/4 tests)

**Test Cases**:

| Test Name | Description | Steps |
|-----------|-------------|-------|
| should navigate to event details page | Tests event navigation | Login → Home → Event Detail |
| should open and close seat layout modal | Tests modal interaction | Login → Event → Open/Close Modal |
| should logout successfully | Tests logout flow | Login → Logout → Verify |
| should display event information | Tests home page display | Login → Verify Events Listed |

**Key Features**:
- Uses `domcontentloaded` for faster page loads
- Implements force clicks to bypass preloader overlays
- Handles dynamic content loading
- Uses `a[href*="event-detail"]` selector for event links

**Execution Time**: ~40-50 seconds

**Command**:
```bash
npm run test:navigation
```

---

### 3. Ticket Search Flow (ticket-search.spec.js)
**Status**: ✅ Passing (1/1 test)

**Test Flow**:
1. **Login** - Authenticate user
2. **Navigate to About Us** - Visit About Us page
3. **Return to Home** - Go back to home page
4. **Get Ticket** - Navigate to event detail page
5. **Select Category** - Choose package/category (if available)
6. **Select Date** - Pick event date (if available)
7. **Search** - Execute search (if available)
8. **Reset** - Clear filters (if available)

**Special Features**:
- Extended timeout (120 seconds) for slow page loads
- Graceful handling of missing elements
- Console logging for each step
- Conditional element interactions

**Execution Time**: ~35-40 seconds

**Command**:
```bash
npx playwright test tests/ticket-search.spec.js
```

---

### 4. Complete User Flow (greatticket.spec.js)
**Status**: ✅ Passing (1/1 test)

**Test Flow**:
1. Login with valid credentials
2. Verify home page load
3. Navigate to event detail
4. View seat layout (if available)
5. Close seat layout modal
6. Return to home page
7. Logout
8. Verify logout successful

**Execution Time**: ~40-50 seconds

**Command**:
```bash
npx playwright test tests/greatticket.spec.js
```

---

## Configuration

### Playwright Configuration (playwright.config.js)

```javascript
{
  testDir: './tests',              // Test files location
  fullyParallel: true,             // Parallel execution enabled
  workers: 1,                      // Sequential execution (1 worker)
  reporter: 'html',                // HTML report generation
  use: {
    headless: true,                // Run without browser UI
    slowMo: 200,                   // 200ms delay between actions
    trace: 'on-first-retry',       // Trace on retry
    screenshot: 'only-on-failure'  // Screenshot on failure
  },
  projects: [
    { name: 'chromium' }           // Run on Chrome
  ]
}
```

### Key Configuration Options

| Option | Value | Purpose |
|--------|-------|---------|
| `workers: 1` | Sequential | Prevents race conditions, more stable |
| `slowMo: 200` | 200ms delay | Makes tests easier to follow visually |
| `headless: true` | Hidden browser | Faster execution, CI/CD friendly |
| `trace: 'on-first-retry'` | Conditional | Debugging failed tests |

---

## Best Practices

### 1. Wait Strategies
```javascript
// ✅ Good - Wait for specific state
await page.waitForLoadState('domcontentloaded');

// ✅ Good - Wait for element
await element.waitFor({ state: 'visible', timeout: 15000 });

// ❌ Avoid - Fixed timeouts
await page.waitForTimeout(5000);
```

### 2. Element Selection
```javascript
// ✅ Good - Specific selector
await page.locator('a[href*="event-detail"]').first();

// ✅ Good - Role-based selector
await page.getByRole('button', { name: 'Sign in' });

// ❌ Avoid - Fragile selectors
await page.locator('div > div > button');
```

### 3. Force Clicks
```javascript
// Use force clicks to bypass overlays
await element.click({ force: true });
```

### 4. Error Handling
```javascript
// Graceful handling of optional elements
const count = await element.count();
if (count > 0) {
    await element.click();
}
```

### 5. Test Independence
- Each test should be independent
- Don't rely on test execution order
- Clean up after tests if needed

---

## Troubleshooting

### Common Issues and Solutions

#### 1. Test Timeout Errors
**Problem**: Test exceeds default 30-second timeout

**Solution**:
```javascript
test('my test', async ({ page }) => {
    test.setTimeout(120000); // Increase to 120 seconds
    // ... test code
});
```

#### 2. Element Not Found
**Problem**: Selector doesn't match any elements

**Solution**:
- Use Playwright Inspector: `npx playwright test --debug`
- Check element visibility
- Wait for page load before interaction
- Use `page.locator().count()` to verify existence

#### 3. Preloader Blocking Clicks
**Problem**: Loading overlay blocks element clicks

**Solution**:
```javascript
await homePage.waitForPageLoad(); // Wait for preloader
await element.click({ force: true }); // Force click
```

#### 4. Tests Not Discovered
**Problem**: Playwright doesn't find test files

**Solution**:
- Verify file is in `tests/` directory
- Check file naming: `*.spec.js` or `*.test.js`
- Verify no syntax errors: `node -c tests/yourfile.spec.js`
- Check `testDir` in `playwright.config.js`

#### 5. Parallel Execution Issues
**Problem**: Tests fail when run in parallel

**Solution**:
```javascript
// In playwright.config.js
workers: 1  // Run sequentially
```

---

## Test Execution Strategy

### Sequential vs Parallel

**Current Configuration**: Sequential (workers: 1)

**Why Sequential?**
- More stable test execution
- Prevents race conditions
- Easier to debug failures
- Consistent results

**When to Use Parallel?**
- Tests are completely independent
- No shared state between tests
- Faster execution needed
- CI/CD pipeline optimization

For more details, see `PARALLEL_VS_SEQUENTIAL.md`

---

## Maintenance Guidelines

### Adding New Tests

1. **Create test file** in `tests/` directory
2. **Follow naming convention**: `feature-name.spec.js`
3. **Import required page objects**
4. **Use descriptive test names**
5. **Add console logs** for debugging
6. **Handle timeouts** appropriately

Example:
```javascript
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Feature Name', () => {
    test('should do something', async ({ page }) => {
        // Test implementation
    });
});
```

### Adding New Page Objects

1. **Create file** in `pages/` directory
2. **Define class** with constructor
3. **Add locators** in constructor
4. **Create methods** for interactions
5. **Export class** using module.exports

Example:
```javascript
class NewPage {
    constructor(page) {
        this.page = page;
        this.element = page.locator('selector');
    }
    
    async doSomething() {
        await this.element.click();
    }
}

module.exports = { NewPage };
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Additional Resources

### Documentation Files
- `README.md` - Quick start guide
- `NAVIGATION_TEST_CASES.md` - Detailed navigation test cases
- `PARALLEL_VS_SEQUENTIAL.md` - Execution strategy guide

### External Links
- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

## Test Summary

| Test Suite | Tests | Status | Execution Time |
|------------|-------|--------|----------------|
| Login Tests | 4 | ✅ Passing | ~35s |
| Navigation Tests | 4 | ✅ Passing | ~45s |
| Ticket Search | 1 | ✅ Passing | ~35s |
| Complete Flow | 1 | ✅ Passing | ~45s |
| **Total** | **10** | **✅ All Passing** | **~160s** |

---

## Contact & Support

For issues or questions:
1. Check this documentation
2. Review test execution logs
3. Use Playwright Inspector for debugging
4. Check Playwright official documentation

---

**Last Updated**: February 2026  
**Project Version**: 1.0.0  
**Playwright Version**: 1.58.1
