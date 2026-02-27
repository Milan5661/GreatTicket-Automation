# GreatTicket Automation Testing

Automated testing suite for GreatTicket website using Playwright and JavaScript.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with browser UI visible
```bash
npm run test:headed
```

### Run tests in interactive UI mode
```bash
npm run test:ui
```

### Run specific test suites
```bash
npm run test:login        # Login tests only (4 tests - ✓ All passing)
npm run test:simple       # Simplified flow tests (3 tests - ✓ All passing)
npm run test:working      # Run all working tests (7 tests)
```

### Debug tests
```bash
npm run test:debug
```

### View test report
```bash
npm run test:report
```

## Test Structure

```
├── pages/                     # Page Object Models
│   ├── LoginPage.js          # Login page interactions
│   ├── HomePage.js           # Home page interactions
│   ├── CartPage.js           # Cart page interactions
│   └── CheckoutPage.js       # Checkout page interactions
├── tests/                    # Test specifications
│   ├── login.spec.js         # Login functionality tests (✓ All passing)
│   ├── simplified-flow.spec.js # Simplified user flow tests
│   ├── navigation.spec.js    # Navigation tests
│   ├── complete-flow.spec.js # End-to-end flow tests
│   └── greatticket.spec.js   # Original test file
└── playwright.config.js      # Playwright configuration
```

## Test Coverage

### Login Tests (✓ All Passing)
- Valid login with correct credentials
- Invalid credentials error handling
- Empty credentials validation
- Login page navigation

### Simplified Flow Tests
- Login and browse home page
- Direct navigation to event pages
- Cart functionality check

### Navigation Tests
- Event details page navigation
- Seat layout modal (when available)
- Logout functionality
- Home page event listings

### Complete Flow Tests
- Full ticket browsing flow
- Event details viewing

## Configuration

The tests are configured to:
- Run in headed mode (browser visible)
- Use slow motion (500ms delay between actions)
- Capture screenshots on failure
- Generate HTML reports
- Run on Chromium browser

## Notes

- Update credentials in test files if needed
- Tests run with `headless: false` for visibility
- Adjust `slowMo` value in `playwright.config.js` to change action speed
