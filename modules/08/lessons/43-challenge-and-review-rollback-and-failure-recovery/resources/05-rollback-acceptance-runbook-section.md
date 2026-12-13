CI/CD with GitHub Actions: Build Safe Software Delivery Pipelines — Lesson 43: Challenge and review: Rollback and failure recovery
Resource: rollback-acceptance-runbook-section.md
Purpose: Adds an explicit acceptance and stopping rule to the recovery runbook.

## Rollback acceptance

A rollback is complete only when all checks pass:

- [ ] Observed version equals the requested known-good version.
- [ ] Health check meets its expected status and state.
- [ ] Business smoke test passes against existing data.
- [ ] Observed schema ID is listed as compatible with the recovered version.

If version or health fails, record `rollback-failed`.

If version and health pass but the smoke or schema check fails, record `code-restored-data-incompatible`.

Do not declare recovery complete, change the expected result, or replace the existing-data smoke test with a weaker check.

Record the workflow run, environment, expected and observed values, unresolved limit, owner, and approved next action.


Verified course plan date: 2026-11-04