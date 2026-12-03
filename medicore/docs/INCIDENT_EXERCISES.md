# Assessment 15 — incident simulation workbook

For each exercise record: timestamp, impact, detection, reproduction steps, logs/request IDs, root cause, containment, corrective change, regression test, recovery verification and prevention owner. Use only synthetic records.

## Scenario A — unauthorized cross-patient read
Expected: patient A cannot retrieve patient B by changing a UUID. Verify 404/403, no sensitive response body, and audit evidence. Add a regression API test.

## Scenario B — overlapping doctor appointments
Send two concurrent bookings for the same doctor and overlapping time. Exactly one should succeed; the other receives HTTP 409. Verify the database has no overlapping active appointments.

## Scenario C — delayed notification
Simulate provider timeout. A production implementation should retry with bounded exponential backoff, idempotency key and dead-letter queue; never duplicate a notification. This demo has no live provider.

## Scenario D — database outage
Stop the DB container. Readiness must fail, requests must return safe errors, and logs must include request IDs but no clinical payloads. Restart DB and verify recovery.

## Scenario E — lab result linked to wrong patient
Verify each result references an existing lab order and that the order's patient identity is immutable after result entry. Record a regression test and corrective migration if needed.
