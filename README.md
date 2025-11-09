# Playwright Example Project

A comprehensive Playwright test automation project featuring both end-to-end (E2E) and API testing capabilities.

## Overview

This project demonstrates best practices for Playwright test automation, including:
- **E2E Testing**: Browser-based testing of web applications (Sauce Demo)
- **API Testing**: REST API testing for airport data services
- **Page Object Model**: Organized page objects for maintainable test code
- **Test Fixtures**: Reusable test data and configurations
- **Service Layer**: API service abstractions

## Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installing Node.js

If you don't have Node.js installed:

1. **Download Node.js**: Visit [https://nodejs.org/](https://nodejs.org/) and download the LTS (Long Term Support) version for Windows
2. **Run the installer**: Follow the installation wizard (this will install both Node.js and npm)
3. **Verify installation**: Open a new terminal/PowerShell window and run:
   ```bash
   node --version
   npm --version
   ```
4. **Restart your terminal/IDE**: After installing Node.js, you may need to restart your terminal or IDE for the PATH changes to take effect

## Installation

Once Node.js is installed:

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

**Note**: If you see `'playwright' is not recognized`, make sure you:
- Have installed Node.js (see Prerequisites above)
- Have run `npm install` first
- Are using `npx playwright` or `npm run` scripts instead of just `playwright`

## Running Tests

### Using Playwright Test for VSCode Extension (Recommended)

#### 1. Installing the Extension

1. Open VS Code
2. Press `Ctrl+Shift+X` (or View → Extensions)
3. Search for **"Playwright Test for VSCode"** by Microsoft
4. Click **Install**

#### 2. Main Ways to Run Tests via Extension

**Method 1: CodeLens Buttons Above Tests**
- Open a test file (e.g., `tests/e2e/sauce-demo.spec.js`)
- Above each test (`test()`) you'll see buttons:
  - ▶️ **Run Test** - run the test
  - 🐛 **Debug Test** - run in debug mode
- Click the button to run the desired test

**Method 2: Testing Panel (Test Explorer)**
1. Open the **Testing** panel in the sidebar (test flask icon)
   - Or press `Ctrl+Shift+T`
2. You'll see a tree of all tests:
   ```
   📁 tests
     📁 e2e
       📁 sauce-demo.spec.js
         ✅ Scenario 1: Verify Inventory Items
         ✅ Scenario 2: Add Item to Cart
     📁 api-tests
       📁 api-tests.airports.spec.js
         ✅ Scenario 1: Verify Airport Count
         ✅ Scenario 2: Verify Specific Airports
   ```
3. Click ▶️ next to a test to run it
4. Click 🐛 for debugging
5. Click ▶️ at file/folder level to run all tests in that group

**Method 3: Command Palette**
1. Press `Ctrl+Shift+P`
2. Type command:
   - `Playwright: Run Tests` - run all tests
   - `Playwright: Run Tests in Current File` - run tests in current file
   - `Playwright: Debug Tests` - debug tests
   - `Playwright: Show Browser` - show browser
   - `Playwright: Pick Locator` - pick locator on page

**Method 4: Context Menu**
- Right-click on test in editor → **Run Test** or **Debug Test**
- Right-click on file in Explorer → **Run Tests**

#### 3. Viewing Results

After running tests:
- ✅ Green checkmarks = test passed
- ❌ Red X marks = test failed
- ⏸️ Gray icons = test skipped
- Click on failed test to see error details

#### 4. Debugging Tests

1. Click 🐛 **Debug Test** above the test
2. VS Code will open browser and stop at breakpoints
3. Use standard debugging tools:
   - F10 - Step Over
   - F11 - Step Into
   - F5 - Continue
   - Shift+F5 - Stop

#### 5. Useful Extension Features

- **Pick Locator**: `Ctrl+Shift+P` → `Playwright: Pick Locator` - interactive element selection on page
- **Show Trace**: View trace files for failed tests
- **Show Report**: Open HTML report
- **Reuse Browser**: Reuse browser between tests (faster, but less isolated)

### Running via Terminal (Alternative)

- Run all tests:
```bash
npm test
```

- Run E2E tests only:
```bash
npm run test:pw:e2e
```

- Run API tests only:
```bash
npm run test:pw:api
```

- Run tests in headed mode (see the browser):
```bash
npm run test:headed
```

- Run tests with UI mode:
```bash
npm run test:ui
```

- Run tests in debug mode:
```bash
npm run test:debug
```

- Generate test code (codegen):
```bash
npm run test:codegen
```

- View test report:
```bash
npm run test:report
```

## Project Structure

```
.
├── tests/                          # Test files
│   ├── e2e/                        # End-to-end tests
│   │   └── sauce-demo.spec.js      # Sauce Demo E2E tests
│   ├── api-tests/                  # API tests
│   │   ├── api-tests.airports.spec.js
│   │   └── api-tests.airports.distance.spec.js
│   ├── page-objects/               # Page Object Model classes
│   │   ├── login.page.js           # Login page object
│   │   └── product.page.js         # Product page object
│   ├── services/                   # API service layer
│   │   └── airport.api.js          # Airport API service
│   └── fixtures/                   # Test data and fixtures
│       ├── airports.json           # Airport test data
│       ├── login-credentials.json  # Login credentials
│       └── products-data.json      # Product test data
├── playwright.config.js            # Playwright configuration
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Test Suites

### E2E Tests (`tests/e2e/`)

**Sauce Demo Tests** (`sauce-demo.spec.js`):
- **Scenario 1**: Verify Inventory Items - Validates product count and details
- **Scenario 2**: Add Item to Cart - Tests adding products to shopping cart

Uses Page Object Model pattern with:
- `LoginPage` - Handles login functionality
- `ProductPage` - Handles product page interactions

### API Tests (`tests/api-tests/`)

**Airports API Tests** (`api-tests.airports.spec.js`):
- **Scenario 1**: Verify Airport Count - Validates total number of airports
- **Scenario 2**: Verify Specific Airports - Validates presence of specific airports

Uses service layer pattern with:
- `AirportAPI` - Handles API requests and responses

## Writing Tests

Tests are located in the `tests/` directory. Each test file should have the `.spec.js` extension.

### E2E Test Example

```javascript
const { test, expect } = require('@playwright/test');
const LoginPage = require('../page-objects/login.page.js');
const ProductPage = require('../page-objects/product.page.js');

test('example test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.visit();
  await loginPage.login('username', 'password');
  
  const productPage = new ProductPage(page);
  await expect(productPage.inventoryItems.first()).toBeVisible();
});
```

### API Test Example

```javascript
const { test, expect } = require('@playwright/test');
const AirportAPI = require('../services/airport.api.js');

test('example API test', async ({ request }) => {
  const airportAPI = new AirportAPI(request);
  const response = await airportAPI.getAllAirports();
  
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(Array.isArray(data.data)).toBeTruthy();
});
```

## Configuration

The Playwright configuration is in `playwright.config.js`. Current settings include:

- **Base URL**: `https://www.saucedemo.com` (for E2E tests)
- **Test Directory**: `./tests`
- **Reporter**: HTML reporter
- **Browsers**: Chromium (Firefox and WebKit are commented out)
- **Trace**: Enabled on first retry
- **Retries**: 2 retries on CI, 0 locally

You can customize:
- Test directory
- Browsers to test against
- Retry settings
- Timeouts
- Base URL
- And more...

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

