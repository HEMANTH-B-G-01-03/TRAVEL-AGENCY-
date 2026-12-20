# BusGo API

Express + MongoDB REST API for bus fleet, route, schedule and ticket management.

## Run

    cp .env.example .env
    npm install
    npm run seed     # demo data and logins
    npm run dev

## Roles

| Role  | Can do |
|-------|--------|
| admin | everything, including deletes |
| staff | create and edit fleet, routes, schedules, bookings |
| user  | search trips, book and cancel own tickets, pay |

## Main endpoints (all under `/api`, JWT bearer auth)

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET|POST /buses`, `/routes`, `/stops`, `/drivers`, `/schedules`, `/bookings`, `/passengers`, `/payments`, `/maintenance`, `/feedback`
- `GET|PUT|DELETE /<resource>/:id`
- `GET /schedules/search?source=&destination=&date=YYYY-MM-DD`
- `GET /schedules/:id/seats`
- `GET /bookings/mine`, `PATCH /bookings/:id/cancel`
- `GET /stats/dashboard` (staff and admin)

List endpoints accept `page`, `limit`, `sort` (for example `-createdAt`), `search`, plus per-resource filters.
