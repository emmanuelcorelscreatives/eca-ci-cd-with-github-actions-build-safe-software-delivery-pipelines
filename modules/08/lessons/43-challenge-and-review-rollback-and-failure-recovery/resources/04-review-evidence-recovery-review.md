CI/CD with GitHub Actions: Build Safe Software Delivery Pipelines — Lesson 43: Challenge and review: Rollback and failure recovery
Resource: review-evidence/recovery-review.md
Purpose: Records the recovery decision, supporting observations, unresolved data limit, ownership, and approved next action.

# Recovery review

Workflow run reference:
Environment: production-like

## Version
Expected version: 1.8.4
Observed version: 1.8.4
Version check: PASS

## Health
Expected health: HTTP 200 with state ok
Observed health: HTTP 200 with state ok
Health check: PASS

## Business smoke test
Test: load existing customer order
Expected result: HTTP 200 with result order-readable
Observed result: HTTP 500 with result schema-error
Business smoke test: FAIL

## Data compatibility
Compatible schemas: m014-add-order-note, m015-add-customer-phone
Observed schema: m016-require-customer-display-name
Observed error: customer_display_name cannot be null
Data compatibility check: FAIL

## Decision
Decision: HOLD
Recovery status: code-restored-data-incompatible
Unresolved limit: Version 1.8.4 cannot safely process the current m016 data state.
Owner:
Approved next action:
Approval reference:


Verified course plan date: 2026-11-04