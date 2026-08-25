# PennyPilot

PennyPilot is a focused personal expense tracker that helps people record everyday purchases, understand category-level spending, and stay within a monthly budget. It is private by design: expense data remains in the visitor's browser and no account is required.

## Features

- Add expenses with description, amount, category, and date
- Clear validation and accessible field-level error messages
- Live total-spent, remaining-budget, and transaction summaries
- Editable monthly budget with over-budget feedback
- Category spending breakdown
- Search and category filters
- Delete transactions with visible confirmation
- Browser persistence across refreshes
- Responsive layouts for desktop, tablet, and mobile
- Purpose-built empty, success, and error states

## Technology

- Next.js-compatible Vinext application
- React 19 and TypeScript
- Vite and OpenAI Sites deployment tooling
- Plain responsive CSS
- Browser `localStorage`
- Node's built-in test runner

## Install

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm test
npm run lint
npm run build
```

## Project documentation

- [Development plan](./PLAN.md)
- [Senior engineer review](./REVIEW_REPORT.md)

## Repository

GitHub repository URL: <https://github.com/MuttuPearl/pennypilot>

## Live application

Public application URL: <https://pennypilot-expense-tracker.alexie-mello-8341.chatgpt.site>

## Privacy and storage

PennyPilot does not collect bank details or send expense records to a server. Data is stored under versioned keys in the current browser's local storage. Clearing site data removes the saved expenses and budget.

