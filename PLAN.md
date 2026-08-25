# PennyPilot Development Plan

## Application name

**PennyPilot — Personal Expense Tracker**

## Problem statement

People often lose sight of small daily purchases and only notice overspending at the end of the month. PennyPilot provides a fast, private, browser-based way to record expenses, understand category totals, and monitor a monthly budget without creating an account.

## Target users

- Students and young professionals tracking everyday spending
- Anyone who wants a lightweight personal budget tool
- Privacy-conscious users who prefer keeping financial entries on their own device

## Main features

- Add an expense with description, amount, category, and date
- Validate required fields, positive amounts, and valid dates
- Show total spending, remaining budget, and transaction count
- Set and persist a monthly budget
- Filter expenses by category and search by description
- Sort and display recent transactions
- Delete an expense with clear feedback
- Show category spending as an accessible visual breakdown
- Persist all user data in browser local storage
- Seed first-time visitors with realistic sample data that can be removed

## Pages/screens required

The app is a focused single-page dashboard with navigation anchors:

1. **Overview** — summary cards, budget progress, and category breakdown
2. **Add expense** — validated transaction form
3. **Transactions** — searchable/filterable expense list with delete actions

## Technology stack

- React + TypeScript
- Vite
- CSS with responsive layouts and accessible states
- Browser `localStorage` for persistence
- Vitest and Testing Library for business-logic/component tests
- OpenAI Sites-compatible Vite output for public deployment

## Project folder structure

```text
.
├── .openai/
│   └── hosting.json
├── public/
├── src/
│   ├── components/
│   ├── lib/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── PLAN.md
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Data that needs to be stored

Expense records:

- `id`: unique identifier
- `description`: short text
- `amount`: positive decimal number
- `category`: one of Food, Transport, Shopping, Bills, Health, Entertainment, or Other
- `date`: ISO date string
- `createdAt`: ISO timestamp

Preferences:

- `monthlyBudget`: positive decimal number
- `hasSeeded`: whether starter data has already been initialized

All data is device-local. No sensitive financial credentials or bank details are collected.

## Development steps

1. Review this plan for missing requirements, scope risks, accessibility, persistence, error handling, and deployment readiness.
2. Scaffold the React/TypeScript site and confirm its generated configuration.
3. Build typed expense models, validation, storage helpers, and aggregation logic.
4. Implement the responsive dashboard, navigation, expense form, filters, summaries, and feedback messages.
5. Add automated tests for validation, totals, persistence-facing behavior, and primary workflows.
6. Run the app locally; verify startup, navigation, valid/invalid form flows, filtering, deletion, refresh persistence, and responsive layout.
7. Run production build and tests; fix important findings.
8. Write README with setup, usage, repository, and live deployment details.
9. Initialize Git, commit the complete source, create/push a GitHub repository when credentials are available.
10. Deploy publicly, verify the public URL, and capture a running-app screenshot.
11. Perform a final senior-engineer review, record prioritized findings, and fix critical/high-impact issues.

## Deployment approach

Primary deployment will use OpenAI Sites for a public URL, with the repository also prepared for Vercel-compatible static deployment. The production build will be verified before publishing. After deployment, the public app will be checked for initial load, add/delete/filter workflows, validation, persistence after refresh, and major runtime errors.

## Acceptance criteria

- A user can add, view, search, filter, and delete expenses.
- Invalid input cannot be submitted and produces understandable messages.
- Summary totals and budget progress update immediately and remain correct.
- Data survives a browser refresh on the same device.
- The interface works at mobile and desktop widths and supports keyboard navigation.
- Tests and the production build pass.
- `PLAN.md`, `README.md`, `.gitignore`, and package metadata are included.
- A public deployment URL and repository URL are documented when publishing credentials are available.

## Plan review

Review completed before development. The original scope was strengthened with explicit acceptance criteria, accessibility expectations, privacy boundaries, first-use behavior, testing targets, refresh persistence verification, and deployment fallback readiness. A backend and authentication are intentionally excluded because device-local persistence is sufficient for this small personal tracker and keeps the assignment reliable and complete.
