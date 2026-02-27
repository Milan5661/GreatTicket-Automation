# Navigation Test Cases - GreatTicket

## Overview
This document contains all navigation-related test cases for the GreatTicket application, including both basic and extended navigation scenarios.

---

## Basic Navigation Test Cases (navigation.spec.js)

### TC-NAV-001: Navigate to Event Details Page
**Priority:** High  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation.spec.js

**Description:** Verify user can navigate from home page to event detail page

**Preconditions:**
- User has valid login credentials
- At least one event is available on home page

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load completely
3. Click on first "View details" button
4. Verify navigation to event detail page

**Expected Result:**
- URL contains `/event-detail/`
- Event information is displayed

**Test Data:**
- Email: thapasalah11@gmail.com
- Password: @Nepal12345

---

### TC-NAV-002: View Seat Layout Modal
**Priority:** Medium  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation.spec.js

**Description:** Verify seat layout modal opens and closes correctly

**Preconditions:**
- User is logged in
- User is on event detail page
- Event has seat layout feature

**Test Steps:**
1. Login and navigate to event detail page
2. Check if "Seat Layout" button exists
3. If available, click "Seat Layout" button
4. Verify modal opens
5. Verify "Close" button is visible
6. Click "Close" button
7. Verify modal closes

**Expected Result:**
- Seat layout modal opens when button is clicked
- Modal displays seat arrangement
- Modal closes when close button is clicked

**Note:** Not all events have seat layout feature

---

### TC-NAV-003: Logout Functionality
**Priority:** High  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation.spec.js

**Description:** Verify user can successfully logout

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click "Logout" link in header
4. Verify logout action completes

**Expected Result:**
- User is logged out
- Session is terminated
- User can no longer access protected pages

---

### TC-NAV-004: Display Event Information on Home Page
**Priority:** High  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation.spec.js

**Description:** Verify home page displays event listings correctly

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for page to load completely
3. Verify URL is home page
4. Verify event listings are visible
5. Verify "View details" buttons are present

**Expected Result:**
- Home page displays multiple event cards
- Each event has "View details" button
- Event information (title, date, venue, price) is visible

---

## Extended Navigation Test Cases (navigation-extended.spec.js)

### TC-NAV-005: Navigate to User Dashboard
**Priority:** Medium  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to their dashboard

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click on "Welcome [Username]" link in header
4. Verify navigation to user dashboard

**Expected Result:**
- URL contains `/userdashboard`
- User dashboard page loads
- User profile information is displayed

---

### TC-NAV-006: Navigate to Cart Page
**Priority:** High  
**Status:** ✅ Automated & Passing  
**File:** tests/simplified-flow.spec.js

**Description:** Verify user can navigate to cart page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click on cart icon in header
4. Verify cart page loads

**Expected Result:**
- Cart page is displayed
- Cart items (if any) are shown
- User can proceed to checkout or continue shopping

---

### TC-NAV-007: Navigate to About Us Page
**Priority:** Low  
**Status:** ⚠️ Automated (May timeout)  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to About Us page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click "About Us" link in navigation menu
4. Verify navigation to About Us page

**Expected Result:**
- URL contains `/about-us`
- About Us page content is displayed

---

### TC-NAV-008: Navigate to Events Page
**Priority:** Medium  
**Status:** ⚠️ Automated (May timeout)  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to Events listing page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click "Event" link in navigation menu
4. Verify navigation to Events page

**Expected Result:**
- URL contains `/events`
- All available events are listed
- Events can be filtered/searched

---

### TC-NAV-009: Navigate to Contact Us Page
**Priority:** Low  
**Status:** ⚠️ Automated (May timeout)  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to Contact Us page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Wait for home page to load
3. Click "Contact Us" link in navigation menu
4. Verify navigation to Contact Us page

**Expected Result:**
- URL contains `/contact-us`
- Contact form is displayed
- Contact information is visible

---

### TC-NAV-010: Direct URL Navigation to Event Detail
**Priority:** Medium  
**Status:** ✅ Automated & Passing  
**File:** tests/simplified-flow.spec.js

**Description:** Verify user can access event detail page via direct URL

**Preconditions:**
- User is logged in
- Valid event URL is known

**Test Steps:**
1. Login with valid credentials
2. Navigate directly to event detail URL
3. Verify event page loads

**Expected Result:**
- Event detail page loads successfully
- Event information is displayed
- User can interact with page elements

**Test Data:**
- Event URL: https://greatticket.my/event-detail/one-tickettwo-concerts-day-1-thenisai-baasha-deva-day-2-naresh-iyer-magical-28190

---

### TC-NAV-011: Navigate Back from Event Detail to Home
**Priority:** Medium  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate back to home page from event detail

**Preconditions:**
- User is logged in
- User is on event detail page

**Test Steps:**
1. Login and navigate to event detail page
2. Navigate back to home page (via URL or back button)
3. Verify home page loads
4. Verify event listings are visible

**Expected Result:**
- User returns to home page
- Event listings are displayed
- Page state is maintained

---

### TC-NAV-012: Navigate Using Browser Back Button
**Priority:** Medium  
**Status:** ✅ Automated & Passing  
**File:** tests/navigation-extended.spec.js

**Description:** Verify browser back button works correctly

**Preconditions:**
- User is logged in
- User has navigated to event detail page

**Test Steps:**
1. Login and navigate to event detail page
2. Click browser back button
3. Verify navigation back to home page

**Expected Result:**
- Browser back button functions correctly
- User returns to previous page (home)
- Page state is preserved

---

### TC-NAV-013: Navigate to Privacy Policy
**Priority:** Low  
**Status:** ⚠️ Automated (May timeout)  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to Privacy Policy page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Scroll to footer
3. Click "Privacy Policy" link
4. Verify navigation to Privacy Policy page

**Expected Result:**
- URL contains `/privacy-policy`
- Privacy Policy content is displayed

---

### TC-NAV-014: Navigate to Terms and Conditions
**Priority:** Low  
**Status:** ⚠️ Automated (May timeout)  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate to Terms and Conditions page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Scroll to footer
3. Click "Terms & Conditions" link
4. Verify navigation to Terms page

**Expected Result:**
- URL contains `/terms-condition`
- Terms and Conditions content is displayed

---

### TC-NAV-015: Navigate to Home from Logo Click
**Priority:** Medium  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify clicking logo navigates to home page

**Preconditions:**
- User is logged in
- User is on any page other than home

**Test Steps:**
1. Login and navigate to event detail page
2. Click on logo in header
3. Verify navigation to home page

**Expected Result:**
- Clicking logo returns user to home page
- Home page loads correctly

---

### TC-NAV-016: Multiple Event Details Navigation
**Priority:** Medium  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user can navigate between multiple event detail pages

**Preconditions:**
- User is logged in
- Multiple events are available

**Test Steps:**
1. Login with valid credentials
2. Navigate to first event detail page
3. Return to home page
4. Navigate to second event detail page
5. Verify both navigations work correctly

**Expected Result:**
- User can view multiple event details
- Navigation between events works smoothly
- Event information is displayed correctly for each event

---

### TC-NAV-017: Verify Navigation Menu Items Visibility
**Priority:** High  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify all navigation menu items are visible and accessible

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Verify "Home" link is visible
3. Verify "About Us" link is visible
4. Verify "Event" link is visible
5. Verify "Contact Us" link is visible
6. Verify "Welcome [Username]" link is visible
7. Verify "Logout" link is visible
8. Verify cart icon is visible

**Expected Result:**
- All navigation menu items are visible
- All links are clickable
- User information is displayed correctly

---

### TC-NAV-018: Navigate to Event by Clicking Event Title
**Priority:** Medium  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify clicking event title navigates to event detail page

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Click on event title (not "View details" button)
3. Verify navigation to event detail page

**Expected Result:**
- Clicking event title navigates to event detail
- Event information is displayed

---

### TC-NAV-019: Verify Cart Badge Updates
**Priority:** Medium  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify cart badge displays correct item count

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Verify cart icon is visible
3. Verify cart badge shows count (initially 0)
4. Add item to cart (if possible)
5. Verify cart badge updates

**Expected Result:**
- Cart badge displays correct number of items
- Badge updates when items are added/removed

---

### TC-NAV-020: Page Refresh Maintains Login State
**Priority:** High  
**Status:** ⚠️ Automated  
**File:** tests/navigation-extended.spec.js

**Description:** Verify user remains logged in after page refresh

**Preconditions:**
- User is logged in

**Test Steps:**
1. Login with valid credentials
2. Verify user is logged in (username visible)
3. Refresh the page (F5 or browser refresh)
4. Verify user is still logged in

**Expected Result:**
- User remains logged in after refresh
- Session is maintained
- User information is still displayed

---

## Test Execution Summary

### Basic Navigation Tests (4 tests)
| Test ID | Test Name | Status | File |
|---------|-----------|--------|------|
| TC-NAV-001 | Navigate to Event Details | ✅ Pass | navigation.spec.js |
| TC-NAV-002 | View Seat Layout Modal | ✅ Pass | navigation.spec.js |
| TC-NAV-003 | Logout Functionality | ✅ Pass | navigation.spec.js |
| TC-NAV-004 | Display Event Information | ✅ Pass | navigation.spec.js |

**Pass Rate:** 100% (4/4)

### Extended Navigation Tests (16 tests)
| Test ID | Test Name | Status | File |
|---------|-----------|--------|------|
| TC-NAV-005 | Navigate to User Dashboard | ✅ Pass | navigation-extended.spec.js |
| TC-NAV-006 | Navigate to Cart | ✅ Pass | simplified-flow.spec.js |
| TC-NAV-007 | Navigate to About Us | ⚠️ Timeout | navigation-extended.spec.js |
| TC-NAV-008 | Navigate to Events Page | ⚠️ Timeout | navigation-extended.spec.js |
| TC-NAV-009 | Navigate to Contact Us | ⚠️ Timeout | navigation-extended.spec.js |
| TC-NAV-010 | Direct URL Navigation | ✅ Pass | simplified-flow.spec.js |
| TC-NAV-011 | Navigate Back to Home | ✅ Pass | navigation-extended.spec.js |
| TC-NAV-012 | Browser Back Button | ✅ Pass | navigation-extended.spec.js |
| TC-NAV-013 | Navigate to Privacy Policy | ⚠️ Timeout | navigation-extended.spec.js |
| TC-NAV-014 | Navigate to Terms | ⚠️ Timeout | navigation-extended.spec.js |
| TC-NAV-015 | Logo Click Navigation | ⚠️ Testing | navigation-extended.spec.js |
| TC-NAV-016 | Multiple Events Navigation | ⚠️ Testing | navigation-extended.spec.js |
| TC-NAV-017 | Menu Items Visibility | ⚠️ Testing | navigation-extended.spec.js |
| TC-NAV-018 | Event Title Click | ⚠️ Testing | navigation-extended.spec.js |
| TC-NAV-019 | Cart Badge Updates | ⚠️ Testing | navigation-extended.spec.js |
| TC-NAV-020 | Page Refresh Login State | ⚠️ Testing | navigation-extended.spec.js |

**Stable Tests:** 5/16 (31%)  
**Tests with Issues:** 11/16 (69%)

---

## Overall Navigation Test Summary

**Total Navigation Test Cases:** 20  
**Automated:** 20 (100%)  
**Stable & Passing:** 9 (45%)  
**Needs Optimization:** 11 (55%)

---

## Test Execution Commands

```bash
# Run basic navigation tests (4 tests - all passing)
npm run test:navigation

# Run extended navigation tests (16 tests - some may timeout)
npm run test:navigation-extended

# Run all stable tests including navigation
npm run test:all-stable

# Run specific test
npx playwright test tests/navigation-extended.spec.js --grep "TC-NAV-005"

# Run in UI mode for debugging
npm run test:ui
```

---

## Known Issues

1. **Timeout Issues:** Some navigation tests timeout due to slow page loads or preloader issues
2. **Preloader Blocking:** Persistent preloader can block navigation clicks
3. **Network Idle:** Some pages never reach network idle state

## Recommendations

1. **For Stable Tests:** Use basic navigation tests (navigation.spec.js)
2. **For Extended Testing:** Run extended tests individually with increased timeouts
3. **For CI/CD:** Use only stable tests (TC-NAV-001 through TC-NAV-006, TC-NAV-010 through TC-NAV-012)

---

## Document Information

- **Created:** February 8, 2026
- **Last Updated:** February 8, 2026
- **Version:** 1.0
- **Status:** Active
