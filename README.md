# Ledger — Personal Expense Tracker

A responsive personal finance tracker built with React, TypeScript, and Vite.
Track income and expenses, organize them by category, and see monthly
summaries — all persisted to `localStorage` so your data survives a refresh.

## Design

The visual language is drawn from paper accounting ledgers: an olive-paper
background with faint ruled lines, IBM Plex Mono for every figure
(tabular numbers, like a checkbook register), and monthly summary cards
shaped like torn ledger stubs, with the classic red-ink-for-debits /
black-for-credits convention.

## Features

- Add income or expense transactions with amount, date, category, and note
- Create custom categories on the fly
- Monthly summary: total income, total expenses, net
- Category breakdown with proportional bars
- Full transaction ledger table, sorted by date, with delete
- Month picker to browse history
- All data persisted locally in the browser — no backend required
- Fully responsive: sidebar form collapses above the content on narrow
  screens, summary cards stack, table stays scannable on mobile

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/       UI components (form, summary cards, breakdown, table, header)
  hooks/            useLocalStorage (persistence) and useTransactions (data + derived state)
  styles/           tokens.css (design tokens) and app.css (layout/components)
  types.ts          Shared TypeScript types
  defaultCategories.ts  Seed categories on first run
```

## Tech stack

- React 19 + TypeScript
- Vite
- No UI framework — hand-written CSS using a small design-token system
- Browser `localStorage` for persistence (no backend/database)
