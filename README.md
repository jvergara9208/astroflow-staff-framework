# Astroflow Automation Framework

A scalable Playwright E2E test automation framework for the Astroflow logistics platform. The project focuses on resilient page objects, deterministic test data, and strict DOM isolation for stable CI runs.

## Architecture Highlights

- Robust Page Object Model: Uses a layered `BasePage` abstraction to centralize core interactions and keep specs small.
- Strict-mode friendly selectors: Relies on unique, scoped locators to avoid duplicate DOM collisions.
- Deterministic data factory: Uses `@faker-js/faker` to generate localized, collision-resistant test data.
- Native dialog handling: Captures JavaScript alerts with `page.once('dialog')` so tests do not hang.
- Web-first assertions: Avoids fixed waits and depends on Playwright's auto-retrying locators.

## Repository Structure

```
astroflow-staff-framework/
├── pages/
│   ├── base.page.ts
│   └── main.page.ts
├── tests/
│   ├── example.spec.ts
│   └── requestQuote.spec.ts
├── utils/
│   └── dataFactory.ts
├── playwright.config.ts
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- `pnpm`

## Setup

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/astroflow-staff-framework.git
cd astroflow-staff-framework
```

2. Install dependencies:

```bash
pnpm install
```

3. Install Playwright browser binaries:

```bash
pnpm playwright install chromium
```

4. Create a `.env` file in the project root:

```bash
BASE_URL=https://astroflow.wingflows.com
```

## Execution Matrix

Run the suite with the mode that fits your workflow:

```bash
pnpm playwright test --ui
```

Interactive UI mode for local debugging.

```bash
pnpm playwright test
```

Headless execution for CI and automated runs.

```bash
pnpm playwright test --debug
```

Step-by-step debug mode with the Playwright inspector.

## Reporting

Generate the HTML report after a run:

```bash
pnpm playwright show-report
```

Trace logs and screenshots are attached automatically on failure.

## Development Notes

### Test Data Strategy

- The data strategy relies on decoupled factory interfaces such as `QuoteFormData`.
- Dynamic sequences reduce the risk of collisions in parallel execution.
- Localized generation rules help produce valid Colombian mobile numbers.

### Locator Strategy

- Locators are scoped to stable semantic containers to avoid duplicate matches.
- Scroll-into-view flows are used before interaction on dynamic layouts.
- Dialog listeners are registered early to handle alerts before submission completes.

## Git Workflow

```bash
git status
git add .
git commit -m "feat: implement resilient POM architecture, localized faker data factory, and alert interception"
git push origin feature/implement-pom-and-data-factory
```
