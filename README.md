# BusGo - bus management system

Full stack project: **React + Vite** frontend, **Express + MongoDB** backend.

- `backend/`  - 100 files: REST API, JWT auth, roles, seat booking, payments, seeds, tests
- `frontend/` - 100 files: staff console (fleet, routes, schedules, bookings) and rider flow (search, seat map, pay, cancel)

## Quick start

    # terminal 1
    cd backend && cp .env.example .env && npm install && npm run seed && npm run dev

    # terminal 2
    cd frontend && npm install && npm run dev

Open http://localhost:5173 and sign in with a seeded account:

| Role  | Email             | Password  |
|-------|-------------------|-----------|
| admin | admin@busgo.com   | Admin@123 |
| staff | staff@busgo.com   | Staff@123 |
| user  | user@busgo.com    | User@123  |

Backend tests: `cd backend && npm test` (uses an in-memory MongoDB).

## Many small commits

    git init
    ./scripts/commit-each-file.sh

This makes one commit per file with a message like `feat(backend): add src/services/busService.js`.
