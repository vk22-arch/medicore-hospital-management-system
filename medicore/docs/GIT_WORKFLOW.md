# Git collaboration and review

1. Create `main` as protected; require pull request, one reviewer, passing CI, and no force pushes.
2. Use branches `feature/<assessment>-<short-name>` and small, meaningful commits.
3. Require review from a second person for database migrations, role/consent changes, audit changes and clinical data structures.
4. Link each PR to an assessment issue; include risk, rollback and test evidence.
5. Never commit `.env`, patient data, tokens or credentials. Use repository secrets for deployment.
6. Run API/analytics/web tests and review generated OpenAPI changes before merge.
