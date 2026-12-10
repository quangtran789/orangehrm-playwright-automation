# OrangeHRM Test Automation with Playwright

This is my personal project to practice test automation.
I test **OrangeHRM**, an open-source HR system, with **Playwright** and **TypeScript**.

## Tech stack

| Tool | Use |
|---|---|
| Playwright | Run UI and API tests |
| TypeScript | Programming language |
| Docker | Run OrangeHRM on my computer |
| GitHub Issues | Report bugs |

## What I test

| Module | What is covered |
|---|---|
| Login | Valid login, wrong username or password, empty fields, password is hidden, login with Enter and Tab key, SQL injection, XSS |
| Logout | Logout, cannot go back to Dashboard after logout (Back button, direct URL) |
| PIM - Add Employee | 32 test cases: add employee, required fields, max length, duplicate Employee Id, profile picture upload, create login account, Enabled and Disabled account, Cancel button, XSS, user role (ESS user cannot open the Add Employee page) |

## Main techniques

- **Page Object Model (POM):** each page has its own class with locators and actions. Tests are short and easy to read.
- **Custom fixtures:** tests get page objects directly, for example `async ({ loginPage }) => ...`.
- **Data-driven tests:** one test runs with many sets of data, for example invalid login data and max length data.
- **Login once with `storageState`:** a setup step logs in as Admin one time and saves the session. Other tests reuse it, so they run faster.
- **API for test data:** I use the OrangeHRM API to create test data and to delete it after each test, even when the test fails. The system stays clean.
- **Many browser contexts:** in one test, Admin creates a new user in one window, and the new user logs in in another window.
- **Environment variables:** username and password are in a `.env` file, not in the code.

## Project structure

```
orangehrm-playwright/
├── api/              # API helpers (create and delete employees)
├── fixtures/         # Custom fixtures
├── pages/            # Page Object classes
├── test-data/        # Test data and files for upload
├── tests/            # Test files (*.spec.ts) and login setup
├── utils/            # Helper functions
├── .env.example      # Example environment variables
└── playwright.config.ts
```

## How to run

### 1. Start OrangeHRM with Docker

Create a file `docker-compose.yml`:

```yaml
services:
  orangehrm:
    image: orangehrm/orangehrm:latest
    ports:
      - "8080:80"
    depends_on:
      - mariadb
  mariadb:
    image: mariadb:11
    environment:
      MARIADB_ROOT_PASSWORD: root123
      MARIADB_DATABASE: orangehrm
```

Run `docker compose up -d`, then open http://localhost:8080 and finish the install steps.
Remember the Admin username and password you create.

### 2. Install the project

```bash
npm install
npx playwright install
```

### 3. Set environment variables

Copy `.env.example` to `.env` and fill in your values:

```
BASE_URL=http://localhost:8080
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
```

### 4. Run the tests

```bash
npm test             # run all tests
npm run report       # open the HTML report
```

## Bugs found

While writing the tests, I found these bugs in OrangeHRM OS 5.9.1:

| Issue | Module | Bug | Severity |
|---|---|---|---|
| #1 | PIM | Confirm Password shows "Passwords do not match" instead of "Required" when both password fields are empty | Low |
| #2 | Login | A username with an accent (`admìn`) can log in to the `Admin` account | Medium |
| #3 | PIM | Employee name is saved with extra spaces at the start and end | Low |

These tests are marked with `test.fail()`, so the test report stays green while the bugs are still open.

## What I learned

- How to write stable locators (`getByRole`, `getByText`, `filter`).
- How to find and fix flaky tests (for example, two tests used the same Employee Id at the same time).
- How to keep tests independent and clean up test data with the API.
- How to write clear bug reports.
