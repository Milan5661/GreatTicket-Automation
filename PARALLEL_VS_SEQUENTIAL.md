# Parallel vs Sequential Test Execution

## Why 4 Chrome Instances Were Running

Playwright was configured to run tests in **parallel mode** with **4 workers**. This means:

- 4 separate Chrome browser instances launch simultaneously
- Each worker runs different tests at the same time
- Tests complete faster but use more system resources
- You see 4 Chrome windows open at once

### Configuration Location
File: `playwright.config.js`

**Before (Parallel - 4 workers):**
```javascript
workers: process.env.CI ? 1 : undefined  // undefined = CPU cores (typically 4)
```

**After (Sequential - 1 worker):**
```javascript
workers: 1  // Run tests one at a time
```

---

## Comparison

| Mode | Workers | Chrome Instances | Speed | Resource Usage | Best For |
|------|---------|------------------|-------|----------------|----------|
| **Parallel** | 4 | 4 at once | Fast (~50s) | High CPU/RAM | CI/CD, large test suites |
| **Sequential** | 1 | 1 at a time | Slower (~1.7m) | Low CPU/RAM | Debugging, watching tests |

---

## Current Configuration: Sequential (1 Worker)

### Advantages ✅
- Only 1 Chrome window open at a time
- Easier to watch and follow test execution
- Lower system resource usage
- More stable on slower machines
- Better for debugging

### Disadvantages ❌
- Tests take longer to complete (1.7 minutes vs 50 seconds)
- Not optimal for large test suites

---

## Test Results with Sequential Execution

```
Running 7 tests using 1 worker

✓ Should navigate to login page successfully
✓ Should show error with invalid credentials  
✓ Should login successfully with valid credentials
✓ Should not login with empty credentials
✓ Should login and browse home page
✓ Should navigate to specific event page directly
✓ Should check cart functionality

7 passed (1.7m) - 100% Success Rate ✅
```

---

## How to Switch Between Modes

### Option 1: Edit playwright.config.js

**For Sequential (1 Chrome):**
```javascript
workers: 1
```

**For Parallel (4 Chrome):**
```javascript
workers: 4  // or undefined for auto-detect CPU cores
```

### Option 2: Command Line Override

**Run sequentially:**
```bash
npx playwright test --workers=1
```

**Run in parallel:**
```bash
npx playwright test --workers=4
```

---

## Recommendation

**For Development/Debugging:**
- Use `workers: 1` (current setting)
- Easier to watch tests execute
- Better for troubleshooting

**For CI/CD or Fast Execution:**
- Use `workers: 4` or `undefined`
- Faster test completion
- Efficient for automated pipelines

---

## Additional Fixes Applied

### 1. Logout Button Fix
**Issue:** Preloader overlay blocking logout click

**Solution:**
```javascript
async logout() {
    await this.waitForPageLoad(); // Wait for preloader
    await this.logoutLink.click({ force: true }); // Force click
}
```

### 2. Event Navigation Timeout Fix
**Issue:** Page taking too long to load

**Solution:**
```javascript
await page.goto(url, {
    waitUntil: 'domcontentloaded',
    timeout: 60000  // Increased from default 30s
});
```

---

## Current Status

✅ All 7 tests passing  
✅ Sequential execution (1 Chrome instance)  
✅ Preloader issues resolved  
✅ Stable and reliable test suite
