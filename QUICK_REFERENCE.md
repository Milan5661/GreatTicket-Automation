# GreatTicket Test Automation - Quick Reference Guide

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests
npm test

# Run with browser visible
npm run test:headed
```

---

## 📋 Common Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with browser visible |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:debug` | Debug mode |
| `npm run test:report` | View HTML report |
| `npm run test:login` | Run login tests only |
| `npm run test:navigation` | Run navigation tests only |

---

## 📁 File Structure

```
tests/
├── login.spec.js           # Login tests (4 tests)
├── navigation.spec.js      # Navigation tests (4 tests)
├── ticket-search.spec.js   # Ticket search flow (1 test)
└── greatticket.spec.js     # Complete flow (1 test)

pages/
├── LoginPage.js            # Login page object
├── HomePage.js             # Home page object
└── GetTickets.js           # Tickets page object
```

---

## 🔑 Test Credentials

```
Email: thapasalah11@gmail.com
Password: @Nepal12345
```

---

## 🧪 Test Suites

### Login Tests (4 tests)
```bash
npm run test:login
```
- ✅ Valid login
- ✅ Invalid credentials
- ✅ Empty credentials
- ✅ Page navigation

### Navigation Tests (4 tests)
```bash
npm run test:navigation
```
- ✅ Event details navigation
- ✅ Seat layout modal
- ✅ Logout functionality
- ✅ Event information display

### Ticket Search (1 test)
```bash
npx playwright test tests/ticket-search.spec.js
```
- ✅ Complete search flow: About Us → Get Ticket → Category → Date → Search → Reset

### Complete Flow (1 test)
```bash
npx playwright test tests/greatticket.spec.js
```
- ✅ Full user journey: Login → Browse → View → Logout

---

## 🔧 Configuration Quick Reference

### playwright.config.js
```javascript
testDir: './tests'          // Test location
workers: 1                  // Sequential execution
headless: true              // No browser UI
slowMo: 200                 // 200ms delay
reporter: 'html'            // HTML reports
```

---

## 🐛 Debugging

### Run specific test
```bash
npx playwright test -g "test name"
```

### Debug mode
```bash
npx playwright test --debug
```

### Check test syntax
```bash
node -c tests/filename.spec.js
```

### List all tests
```bash
npx playwright test --list
```

---

## 📊 Page Object Methods

### LoginPage
```javascript
await loginPage.navigate()
await loginPage.login(email, password)
```

### HomePage
```javascript
await homePage.waitForPageLoad()
await homePage.goToEventDetail()
await homePage.viewSeatLayout()
await homePage.closeSeatLayout()
await homePage.logout()
```

---

## ⚡ Common Patterns

### Basic Test Structure
```javascript
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Feature Name', () => {
    test('should do something', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        // Test steps...
    });
});
```

### Increase Timeout
```javascript
test('my test', async ({ page }) => {
    test.setTimeout(120000); // 120 seconds
    // Test code...
});
```

### Wait for Element
```javascript
await element.waitFor({ state: 'visible', timeout: 15000 });
```

### Force Click (bypass overlays)
```javascript
await element.click({ force: true });
```

### Check Element Exists
```javascript
const count = await element.count();
if (count > 0) {
    await element.click();
}
```

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Timeout error | Increase timeout: `test.setTimeout(120000)` |
| Element not found | Use `--debug` mode to inspect |
| Preloader blocking | Use `waitForPageLoad()` and `force: true` |
| Tests not found | Check file is in `tests/` with `.spec.js` extension |
| Parallel failures | Set `workers: 1` in config |

---

## 📈 Test Status

| Suite | Tests | Status | Time |
|-------|-------|--------|------|
| Login | 4 | ✅ | ~35s |
| Navigation | 4 | ✅ | ~45s |
| Ticket Search | 1 | ✅ | ~35s |
| Complete Flow | 1 | ✅ | ~45s |
| **Total** | **10** | **✅** | **~160s** |

---

## 📚 Documentation Files

- `PROJECT_DOCUMENTATION.md` - Complete documentation
- `README.md` - Setup and basic usage
- `NAVIGATION_TEST_CASES.md` - Navigation test details
- `PARALLEL_VS_SEQUENTIAL.md` - Execution strategies
- `QUICK_REFERENCE.md` - This file

---

## 🌐 Website

**URL**: https://greatticket.my

**Test Environment**: Production

---

## 💡 Tips

1. Always run `waitForPageLoad()` after navigation
2. Use `force: true` for clicks when preloader is present
3. Use descriptive test names
4. Add console logs for debugging
5. Keep tests independent
6. Use Page Object Model for maintainability

---

**Version**: 1.0.0  
**Last Updated**: February 2026
