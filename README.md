# OrangeHRM Playwright Automation Framework

An AI-assisted end-to-end test automation framework
developed using Playwright, JavaScript, and Page Object Model (POM).

## Project Overview

This project automates the OrangeHRM open-source demo application.

It covers login validation and employee management workflows
using Playwright with JavaScript.

Playwright MCP was used for browser inspection, locator
verification, and functional workflow exploration.

GitHub Copilot was used to assist with test development.

## Tech Stack

- JavaScript
- Playwright
- Node.js
- Page Object Model (POM)
- Playwright MCP Server
- GitHub Copilot
- JSON Test Data
- GitHub Actions CI

## Framework Structure

Orange_HRM_AI_Assist/
  Pages/
    Loginpage.js
    PIMPage.js

  Test_Data/
    Login.json
    PIM.json

  tests/
    Login.spec.js
    PIM.spec.js

  .github/
    workflows/
      playwright.yml

  playwright.config.js
  package.json
  package-lock.json
  README.md

## Automated Test Scenarios

### Login Module

- TC01: Valid Login
- TC02: Invalid Login
- TC03: Empty Username Validation
- TC04: Empty Password Validation

### PIM Module

- TC05: Employee Management E2E Workflow

Workflow:

Login → Dashboard → PIM → Add Employee →
Save Employee → Search Employee →
Verify Employee Details → Logout

## Installation

Clone the repository:

```bash
git clone https://github.com/vinothkumarbaskar1-creator/AI_Assist.git
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Test Execution

Run all tests:

```bash
npx playwright test
```

Run login tests:

```bash
npx playwright test tests/Login.spec.js
```

Run PIM E2E tests:

```bash
npx playwright test tests/PIM.spec.js
```

## Test Reports

Generate and view the Playwright HTML report:

```bash
npx playwright test --reporter=html
```

```bash
npx playwright show-report
```

## CI Integration

GitHub Actions is configured to execute Playwright
automation tests when changes are pushed to
configured branches.

The pipeline performs:

1. Repository checkout
2. Node.js setup
3. Dependency installation
4. Playwright browser installation
5. Automated test execution
6. Test report upload

## Project Highlights

- Page Object Model design
- Reusable page methods
- JSON-based test data
- AI-assisted browser verification
- XPath locator validation
- End-to-end employee workflows
- Automated CI execution
- HTML test reporting

## Author

Vinothkumar

QA Engineer | Manual Testing | Playwright Automation