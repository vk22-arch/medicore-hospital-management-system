# Architecture decisions

## Request flow
Browser → Next.js UI → Express `/api/v1` → PostgreSQL. FastAPI is a separate analytics service for aggregate synthetic operational metrics. Redis is provisioned for future background jobs; do not treat it as the system of record.

## Data ownership
Express/PostgreSQL owns every operational and clinical entity. Analytics receives validated aggregate/sample payloads and does not persist a second copy of patient records. FHIR export is a limited R4-shaped demonstration requiring explicit `FHIR_EXPORT` consent.

## Consistency and concurrency
Appointment creation opens a PostgreSQL transaction, takes a transaction-scoped advisory lock per doctor, checks overlapping active intervals, then inserts. This serializes booking attempts for a provider and prevents concurrent double-booking in this baseline. Production alternatives include an exclusion constraint using `btree_gist` and range types. Status changes are explicit enums. External side effects must be dispatched through an outbox and idempotent worker; the demo does not claim a production worker is implemented.

## Security boundaries
JWT authenticates requests; role middleware enforces coarse-grained access; patient records are checked against the authenticated patient identity. Clinical routes are role-restricted. Consent is required for the demonstrated FHIR export. Audit writes are awaited for sensitive mutations/reads. Never rely on frontend navigation as authorization.

## Known learning-project limitations
- Demo JWT is stored in browser localStorage; replace with secure HttpOnly cookies, refresh rotation and CSRF protection for production.
- No MFA, external identity provider, encryption-at-rest key management, full consent-policy engine, or certified clinical workflow.
- FHIR mapping is intentionally partial; validate against a real FHIR R4 server and profiles before claiming interoperability.
- Email/SMS and cloud hosting are sandbox/documentation tasks, not live providers.
- Redis is health-checked but not yet used as a durable job queue. Implement outbox + BullMQ, retry policy, dead-letter handling and idempotency before production.
