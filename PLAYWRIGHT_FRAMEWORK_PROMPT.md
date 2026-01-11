# Playwright Framework Setup Prompt

## Project Context

This is a Playwright test automation framework project for testing the **Sauce Demo** website.

### Target Application
- **URL**: https://www.saucedemo.com/
- **Purpose**: E-commerce demo application for testing automation frameworks
- **Features**: User authentication, product browsing, shopping cart, checkout process

## Framework Requirements

### 1. Project Structure
- Use modern Playwright best practices
- Implement Page Object Model (POM) pattern
- Organize tests in a logical, maintainable structure
- Include configuration files for different environments if needed

### 2. Test Organization
- Create separate page objects for different pages/sections:
  - Login page
  - Products/Inventory page
  - Shopping cart page
  - Checkout pages (information, overview, complete)
- Organize test files by feature/functionality
- Use descriptive test names and clear test structure

### 3. Configuration
- Set up `playwright.config.js` (or `.ts`) with:
  - Multiple browsers (Chromium, Firefox, WebKit)
  - Viewport configurations
  - Timeout settings
  - Screenshot/video on failure options
  - Base URL configuration pointing to https://www.saucedemo.com/
  - Test execution options (parallel, workers, etc.)

### 4. Test Data Management
- Handle test credentials (standard users available on Sauce Demo)
- Consider data-driven testing approach
- Manage test data separately from test code

### 5. Best Practices
- Use Playwright's built-in waiting mechanisms (auto-wait)
- Implement proper error handling
- Add meaningful assertions
- Include setup/teardown hooks where appropriate
- Use fixtures for common test setup
- Add proper logging and reporting

### 6. CI/CD Ready
- Ensure tests can run in headless mode
- Configure for GitHub Actions (optional but recommended)
- Include proper exit codes for CI integration

### 7. Documentation
- Add README.md with:
  - Setup instructions
  - How to run tests
  - Test structure explanation
  - Prerequisites

## Sauce Demo Specific Notes

### Available Test Users
The Sauce Demo site provides standard test users:
- Standard user credentials
- Performance glitch user
- Problem user
- Locked out user

### Key User Flows to Test
1. **Login Flow**: Valid/invalid credentials
2. **Product Browsing**: View products, filter, sort
3. **Shopping Cart**: Add/remove items
4. **Checkout Process**: Complete purchase flow
5. **Logout**: User session management

### Test Scenarios to Consider
- Happy path scenarios
- Error handling (invalid login, locked account)
- Edge cases
- UI element interactions
- Form validations

## Implementation Guidelines

1. **Start Simple**: Begin with basic test structure and expand
2. **Reusable Components**: Create reusable page objects and helper functions
3. **Maintainable Code**: Write clean, readable, and maintainable test code
4. **Scalability**: Structure the framework to easily add new tests
5. **Reporting**: Consider adding test reporting (HTML reports, Allure, etc.)

## Technology Stack
- **Testing Framework**: Playwright
- **Language**: JavaScript or TypeScript (specify preference)
- **Package Manager**: npm
- **Version Control**: Git (repository already created)

---

**Use this document as context when building the Playwright framework. Follow modern best practices and create a production-ready test automation framework.**

