# Signup Automation — Playwright E2E Test

Automated end-to-end test for the [Authorized Partner](https://authorized-partner.vercel.app/) signup flow, including email verification using YopMail.

## What This Test Does

1. Opens the website and starts the signup process
2. Fills out the registration form with random data (unique email + phone each run)
3. Navigates to YopMail to retrieve the OTP verification code from email
4. Enters the OTP back into the app to verify the email
5. Completes all remaining form steps (Agency Details, Experience, Preferences)
6. Uploads required documents and submits the form

## Prerequisites

- **Node.js** v18 or above — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Setup

1. Clone this repository:

   ```bash
   git clone https://github.com/madhubikram/signup-email-verification-automation.git
   cd signup-email-verification-automation
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## How to Run

### Run on all browsers (Chromium, Firefox, Webkit):

```bash
npx playwright test -g "Fully Automated" --headed
```

### Run on Chromium only:

```bash
npx playwright test --project=chromium --headed
```

## CAPTCHA Handling

YopMail occasionally shows a CAPTCHA. When this happens:

1. The test will **pause automatically**
2. Solve the CAPTCHA manually in the browser
3. Click **Resume** in the Playwright Inspector to continue

## Environment Details

| Component       | Version                   |
| --------------- | ------------------------- |
| Node.js         | v22.13.1                  |
| Playwright      | v1.58.2                   |
| Language        | TypeScript                |
| OS              | Windows                   |
| Browsers Tested | Chromium, Firefox, WebKit |

## Test Data

| Field               | Value                                                 |
| ------------------- | ----------------------------------------------------- |
| Email               | `test.Madhu.<random>@yopmail.com` (generated per run) |
| Phone               | `98<random 8 digits>` (generated per run)             |
| Password            | `Iceagent2003@`                                       |
| Name                | Madhu Magar                                           |
| Agency Name         | Cloud                                                 |
| Country             | France                                                |
| Preferred Countries | Canada                                                |
| Upload Files        | `tests/test_doc1.png`                                 |

## Project Structure

```
├── tests/
│   ├── signup_automation_script.spec.ts   # Main test file
│   ├── test_doc1.png                      # Document for upload test
│   └── test_doc2.png                      # Additional test document
├── playwright.config.ts                   # Playwright configuration
├── package.json                           # Project dependencies
├── demo_video.mp4                         # Demo video of the automated test
└── README.md                              # This file
```
