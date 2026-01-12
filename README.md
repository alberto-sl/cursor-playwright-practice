# Playwright Test Automation Framework

A comprehensive test automation framework for the [Sauce Demo](https://www.saucedemo.com/) e-commerce application using Playwright and TypeScript.

## 🎯 Overview

This framework implements modern test automation best practices including:
- **Page Object Model (POM)** pattern for maintainable test code
- **Data-driven testing** approach with centralized test data
- **Multi-browser support** (Chromium, Firefox, WebKit)
- **Comprehensive test coverage** for key user flows
- **CI/CD ready** configuration

## 📋 Prerequisites

- **Node.js** version 20.0.0 or higher
- **npm** (comes with Node.js)
- **TypeScript** (installed as a dev dependency)
- **Git** (for version control)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/alberto-sl/cursor-playwright-practice.git
cd cursor-playwright-practice
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install
```

This will download the required browser binaries (Chromium, Firefox, WebKit).

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (see browser)

```bash
npm run test:headed
```

### Run Tests with UI Mode (interactive)

```bash
npm run test:ui
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### Run Tests for Specific Browser

```bash
# Chromium only
npm run test:chromium

# Firefox only
npm run test:firefox

# WebKit only
npm run test:webkit
```

### View Test Report

After running tests, view the HTML report:

```bash
npm run test:report
```

## 📁 Project Structure

```
cursor-playwright-practice/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                  # Test files
│   ├── login.spec.ts
│   ├── products.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── logout.spec.ts
├── utils/                   # Utilities and test data
│   └── test-data.ts
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and scripts
└── README.md               # This file
```

## 🏗️ Framework Architecture

### Page Object Model (POM)

The framework uses the Page Object Model pattern to separate page-specific logic from test logic:

- **Pages**: Located in `pages/` directory
  - Each page class contains locators and methods for that page
  - Methods encapsulate page interactions
  - Reduces code duplication and improves maintainability

### Test Data Management

Test data is centralized in `utils/test-data.js`:
- User credentials (standard, locked out, problem, performance glitch users)
- Invalid credentials for negative testing
- Product information
- Checkout data

### Test Organization

Tests are organized by feature/functionality:
- `login.spec.js` - Login flow tests (valid/invalid credentials, locked account)
- `products.spec.js` - Product browsing, sorting, adding to cart
- `cart.spec.js` - Shopping cart operations
- `checkout.spec.js` - Complete checkout process
- `logout.spec.js` - User logout functionality

## ✅ Test Coverage

### Login Flow
- ✅ Successful login with valid credentials
- ✅ Error handling for invalid username
- ✅ Error handling for invalid password
- ✅ Locked out user scenario
- ✅ Empty credentials validation

### Products Page
- ✅ Product display verification
- ✅ Add product to cart
- ✅ Remove product from cart
- ✅ Multiple products in cart
- ✅ Product sorting (A-Z, Z-A, Price Low-High, Price High-Low)
- ✅ Navigation to cart page

### Shopping Cart
- ✅ Empty cart display
- ✅ Add/remove products
- ✅ Multiple products management
- ✅ Continue shopping functionality
- ✅ Proceed to checkout

### Checkout Process
- ✅ Checkout information form validation
- ✅ Checkout overview page verification
- ✅ Payment and shipping information display
- ✅ Total price calculation
- ✅ Complete checkout flow
- ✅ Return to products after completion

### Logout
- ✅ Successful logout
- ✅ Session management after logout

## 🔧 Configuration

The `playwright.config.js` file contains:
- **Base URL**: https://www.saucedemo.com/
- **Browsers**: Chromium, Firefox, WebKit
- **Retries**: 2 retries on CI, 0 locally
- **Screenshots**: Captured on failure
- **Videos**: Recorded on failure
- **Reports**: HTML, List, and JSON reporters

## 🎨 Best Practices Implemented

1. **Page Object Model**: Separates page logic from test logic
2. **Data-Driven Testing**: Centralized test data management
3. **Reusable Components**: Common actions extracted to page objects
4. **Meaningful Assertions**: Clear verification points
5. **Error Handling**: Proper error message verification
6. **Auto-waiting**: Leverages Playwright's built-in waiting mechanisms
7. **Clean Code**: Readable and maintainable test code

## 🐛 Troubleshooting

### Tests Fail with Timeout

- Check internet connection
- Verify Sauce Demo website is accessible
- Increase timeout in `playwright.config.ts` if needed

### Browser Not Found

Run:
```bash
npx playwright install
```

### Permission Errors

Ensure you have proper permissions to:
- Write to the project directory
- Execute npm commands
- Install browser binaries

## 📊 Test Reports

After running tests, you'll find:
- **HTML Report**: `playwright-report/index.html` (view with `npm run test:report`)
- **JSON Report**: `test-results/results.json`
- **Screenshots**: `test-results/` (on failure)
- **Videos**: `test-results/` (on failure)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Ensure all tests pass
5. Create a pull request

## 📝 License

ISC

## 🔗 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Sauce Demo Website](https://www.saucedemo.com/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

---

**Happy Testing! 🚀**

