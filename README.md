# Rollwise

A multi-tenant school management SaaS, built as a portfolio project. Each school's data is isolated from every other school's, enforced by the database itself.

## What works today

- Login with hashed passwords (bcrypt) and signed JWTs
- Multi-tenant data model: schools, users and students
- **Tenant isolation enforced by PostgreSQL row-level security**, not just application code
- React + TypeScript frontend (Vite, Redux Toolkit) talking to a real API
- Express API with Helmet, input validation (zod) and `/health` and `/ready` endpoints
- CI on every push: lint, build, and 17 automated tests against a real Postgres database

## Architecture

```
React (Vite) --> Express API --> PostgreSQL
                    |                |
              JWT carries      RLS policies filter
              the school       every query by school
```

The API never filters by school in its queries. It sets the school from the verified token at the start of each transaction, and Postgres returns only that school's rows.

## Security decisions

- **Row-level security with FORCE**, so the policies apply to the table owner too
- **Transaction-scoped school setting**, so one request's school can never leak into another on a reused connection
- **JWT algorithm pinned to HS256**, so unsigned or re-signed tokens are rejected
- **Same error for unknown email and wrong password**, so login doesn't reveal which accounts exist
- **Attack tests** for a forged token, an unsigned token and a spoofed `x-school-id` header
- Secrets live in `.env`, which is git-ignored

## Tests

- Web: 6 tests (Redux auth slice, login form)
- API: 11 tests (login, token checks, cross-school isolation, health, Helmet headers)

## Run it locally

You need Node 24 and PostgreSQL.

```bash
# database
psql -d postgres -c "CREATE USER rollwise_app WITH PASSWORD 'choose-one'"
psql -d postgres -c "CREATE DATABASE rollwise OWNER rollwise_app"
cd apps/api
psql -U rollwise_app -d rollwise -f migrations/001_init.sql
psql -U rollwise_app -d rollwise -f migrations/002_login_lookup.sql
psql -U rollwise_app -d rollwise -f seeds/dev_seed.sql

# api (create apps/api/.env with DATABASE_URL and JWT_SECRET first)
npm install
npx tsx --env-file=.env scripts/set-demo-passwords.ts
npm run dev

# web
cd ../web
npm install
npm run dev
```

Demo logins (fake data): `chiamakaobison1960@yahoo.com` and `admin@riverdale.test`, both with `demo-password-123`.

## Roadmap

- Docker images for the API and web app
- Kubernetes deployment with PostgreSQL in the cluster
- Terraform for the cloud infrastructure
- Monitoring with Prometheus and Grafana
- Container scanning with Trivy
- Teachers, classes, attendance, grades and fees
