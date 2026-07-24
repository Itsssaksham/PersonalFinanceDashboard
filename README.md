# Ledger — Personal Finance Dashboard

A full-stack personal finance app to track your **net worth, cash flow, and
investment portfolio** in one clean dashboard. Built with a modern SaaS UI that
supports light and dark themes.

![Stack](https://img.shields.io/badge/stack-MERN-4F46E5)

## Features

- **Secure auth** — register / login with JWT-based sessions.
- **Net worth overview** — cash + investments at a glance, with income,
  expenses, and a computed **savings rate**.
- **Cash flow chart** — last 6 months of income vs. expense, plus a running cash
  balance line.
- **Spending breakdown** — doughnut chart and ranked category list.
- **Transactions** — add / edit / delete, with type filter and live search.
- **Investment portfolio** — add stocks & crypto, live prices via Alpha Vantage,
  per-holding and total **P&L %**, one-click price refresh, and delete.
- **CSV export** — download all transactions (auth-aware download).
- **Light / dark mode** — persisted, no flash on load.

## Tech stack

| Layer    | Tech                                                        |
| -------- | ----------------------------------------------------------- |
| Frontend | React 18, Vite, React Router, Tailwind CSS, Chart.js, axios |
| Backend  | Node, Express, MongoDB (Mongoose), JWT, node-cron           |
| Data     | Alpha Vantage (stock & crypto quotes)                       |

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # optional — sensible defaults work out of the box
npm start              # http://localhost:5000
```

**No MongoDB? No problem.** If the `MONGO_URI` you provide isn't reachable, the
server automatically starts an **embedded MongoDB** (via `mongodb-memory-server`)
and persists data to `backend/.mongo-data` — so the app runs with zero database
setup. Point `MONGO_URI` at a real MongoDB / Atlas cluster anytime and it'll use
that instead. Set `USE_MEMORY_DB=true` to always use the embedded one.

`.env` values:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finance_dashboard
USE_MEMORY_DB=false
JWT_SECRET=change-me
ALPHAVANTAGE_API_KEY=your_alpha_vantage_key
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@ledger.app
ADMIN_PASSWORD=admin12345
```

#### Admin / demo login

On first startup the server seeds a ready-to-use admin account (with demo
transactions and holdings so the dashboard isn't empty):

| Email             | Password     |
| ----------------- | ------------ |
| `admin@ledger.app` | `admin12345` |

Change these via `ADMIN_EMAIL` / `ADMIN_PASSWORD`. The login screen also has a
**"Use the demo admin account"** shortcut.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

Optional: set `VITE_API_URL` (defaults to `http://localhost:5000`) if your API
runs elsewhere.

## API

| Method   | Route                             | Description                     |
| -------- | --------------------------------- | ------------------------------- |
| POST     | `/api/auth/register`              | Create account                  |
| POST     | `/api/auth/login`                 | Sign in                         |
| GET      | `/api/finance/summary`            | Net worth, totals, charts data  |
| GET/POST | `/api/finance/transactions`       | List / create transactions      |
| PUT/DEL  | `/api/finance/transactions/:id`   | Update / delete a transaction   |
| GET/POST | `/api/finance/holdings`           | List / create holdings          |
| DELETE   | `/api/finance/holdings/:id`       | Delete a holding                |
| POST     | `/api/finance/holdings/refresh`   | Refresh latest prices           |
| GET      | `/api/export/transactions`        | Download transactions as CSV    |

A daily cron job (9:00) refreshes all holding prices in the background.
