# MediCore — Hospital, Appointment & Patient Care Management

Educational full-stack capstone using synthetic data only. It demonstrates the required architecture: Next.js/TypeScript UI, Express REST API, PostgreSQL system of record, FastAPI analytics service, Redis, Docker Compose, tests and CI.

> **Safety / scope:** This is a learning reference implementation, not a certified medical product. Never enter real patient data. Clinical decisions, prescribing, diagnosis, billing compliance, FHIR conformance, production identity, and deployment security require qualified review before real-world use. FHIR exchange and notifications are represented by safe local/demo adapters unless configured otherwise.

## Quick start (Docker Desktop)

1. Install Docker Desktop and ensure its engine is running.
2. Copy `.env.example` to `.env` (the included values are local demo values only).
3. From this directory run:
   ```bash
   docker compose up --build
   ```
4. Open the web app at http://localhost:3000, API docs at http://localhost:4000/docs (OpenAPI JSON at `/openapi.json`), analytics docs at http://localhost:8000/docs.
5. Sign in with a demo account listed below. Change demo credentials before any shared deployment.
6. Stop with `Ctrl+C`, then `docker compose down`. To also remove this project's database volume, use `docker compose down -v` (this permanently deletes local MediCore demo data).

### Demo accounts
All seeded accounts use password `MediCore!2026` (local demo only).

| Role | Email |
|---|---|
| Administrator | admin@medicore.local |
| Receptionist | reception@medicore.local |
| Doctor | doctor@medicore.local |
| Nurse | nurse@medicore.local |
| Laboratory technician | lab@medicore.local |
| Billing officer | billing@medicore.local |
| Patient | patient@medicore.local |

## Local development without Docker

Requirements: Node.js 20+, npm, Python 3.11+, PostgreSQL 16+, Redis 7+.

- API: `cd apps/api && npm install && npm run dev`
- Web: `cd apps/web && npm install && npm run dev`
- Analytics: `cd services/analytics && python -m venv .venv`; activate it; `pip install -r requirements.txt`; `uvicorn app.main:app --reload --port 8000`

Configure the same environment variables as `.env.example`. The SQL initialization is in `database/init.sql` and runs automatically in Compose on an empty database.

## Architecture and ownership

- **Next.js** owns presentation only; it never makes authorization decisions.
- **Express** is the primary business API and sole owner of patients, staff, departments, appointments, encounters, diagnoses, prescriptions, lab orders/results, invoices, consent and audit records.
- **PostgreSQL** is authoritative storage. Migrations/schema are in `database/`.
- **FastAPI** provides aggregate operational analytics over synthetic/demo payloads. It does not own clinical entities and does not diagnose or recommend treatment.
- **Redis** is available for caching/job infrastructure; this baseline includes a health-checked Redis service and a retry-safe notification queue adapter placeholder, not a fully operated production worker.

## Roles and security

JWT authentication, password hashing, role checks, patient relationship checks, consent-aware access, request IDs, and audit events are enforced in the API. Do not expose secrets or sensitive data in logs. The demo patient account can access only its own record. Staff access is restricted by role; the doctor/nurse/lab/billing routes are scoped by role. A real deployment must add robust refresh-token rotation/revocation, MFA, secure cookie/session policy, key rotation, external identity integration, formal consent policy, encryption/key management, and security review.

## API overview

Base URL: `http://localhost:4000/api/v1`

- `POST /auth/login`, `GET /auth/me`
- `GET|POST /patients`, `GET|PATCH /patients/:id`
- `GET|POST /appointments`, `PATCH /appointments/:id/status`
- `GET|POST /encounters`, `POST /encounters/:id/diagnoses`
- `GET|POST /prescriptions`
- `GET|POST /lab-orders`, `PATCH /lab-orders/:id/result`
- `GET|POST /invoices`, `PATCH /invoices/:id/status`
- `GET|POST /consents`
- `GET /audit-logs` (administrator only)
- `GET /health`, `GET /ready`

All list endpoints accept `page` and `limit`. Responses use `{ data, meta }` or `{ error: { code, message, requestId } }`. The API generates an OpenAPI document at `/openapi.json`; Swagger UI is served at `/docs`.

## Tests

- API: `cd apps/api && npm test`
- Analytics: `cd services/analytics && pytest`
- Web: `cd apps/web && npm test`
- Full stack: `docker compose up --build --wait` (then run the test commands in containers or locally).

Tests are starter coverage for auth, RBAC, appointment collision and analytics validation. Expand with integration and Playwright end-to-end tests before claiming all assessment evidence is complete.

## Assessment mapping (15)

| Assessment | Included implementation / evidence |
|---|---|
| 01 Role-based frontend | Next.js dashboard, role-aware navigation and API-enforced access |
| 02 Hospital APIs | Express modular REST routes for core workflows |
| 03 Relational database | PostgreSQL schema, constraints, indexes, seed data |
| 04 Clinical data security | JWT, role checks, patient relationship, consent check, audit trail |
| 05 Python processing | CSV/JSON validation and operational report helpers |
| 06 FastAPI analytics | Utilization, wait-time and lab-turnaround endpoints |
| 07 Workflow engine | Appointment conflict prevention, status transitions |
| 08 Interoperability | FHIR R4-shaped export/import adapter + notification sandbox stub |
| 09 Docker | Compose services, health checks, private DB/Redis network, persistent volume |
| 10 Git review | Branch/PR checklist in `docs/GIT_WORKFLOW.md` |
| 11 CI/CD | GitHub Actions quality/test workflow; deployment intentionally gated/documented |
| 12 Privacy/workflow tests | API/analytics tests and security test checklist |
| 13 API docs | OpenAPI/Swagger and Postman collection |
| 14 Secure deployment | Deployment hardening checklist and backup/restore runbook |
| 15 Incident simulation | Incident exercise templates and sample scenarios |

**Assessment honesty:** Some external integrations (real FHIR server, email/SMS provider, cloud deployment, monitoring, production backups, worker operations, full Playwright suite) are documented adapters/checklists rather than live third-party integrations. Complete and capture these steps with your own accounts and infrastructure before submitting them as verified.

## Project structure

```text
apps/web/                 Next.js App Router UI
apps/api/                 Express + TypeScript REST API
services/analytics/       FastAPI analytics and data processing
database/                 PostgreSQL schema and seed data
docs/                     architecture, security, runbooks, assessment evidence
.github/workflows/        CI quality workflow
postman/                  API collection
compose.yaml              local multi-service environment
```

## Troubleshooting

- Port conflict: change the host-side port in `compose.yaml` (left side of `:`).
- Database not ready: `docker compose logs db`; wait for its health check, then restart API.
- Fresh demo data: `docker compose down -v && docker compose up --build` (deletes this project's local volume only).
- Login fails: wait for API startup; confirm seeded user in `docker compose logs api` and that `.env` matches Compose defaults.
