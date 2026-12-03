# Secure deployment checklist (Assessment 14)

This repository is a local demo. Before internet exposure:

- Set a unique high-entropy JWT signing secret and use a managed secret store; rotate it.
- Use HTTPS behind a reverse proxy, HSTS, strict CORS allowlist, secure HttpOnly cookies, CSRF defense and rate limits.
- Use managed PostgreSQL with private networking, least-privilege DB credentials, encryption, automated backups and tested point-in-time restore.
- Restrict DB/Redis to private subnets; never publish their ports. Run containers as non-root and scan images/dependencies.
- Add MFA, account lockout, session revocation, access reviews and alerting for suspicious record access.
- Minimize and redact logs; define audit retention and incident response contacts.
- Configure metrics, traces, uptime/readiness alerts, disk/connection monitoring and graceful maintenance windows.
- Test restore into an isolated environment and record recovery time and recovery point.
- Perform threat modeling, penetration testing, privacy/legal review and clinical safety review.

## Local backup/restore exercise

```bash
docker compose exec -T db pg_dump -U medicore medicore > medicore-demo-backup.sql
# Restore only into an intentionally disposable local database:
docker compose exec -T db psql -U medicore -d medicore < medicore-demo-backup.sql
```

Never use these instructions with real patient data or production databases without a reviewed backup policy.
