# 40. Partial failures

[Course index](../../../../README.md)

## Learning objective

Classify an interrupted deployment and identify when data changes prevent safe rollback.

## Materials

- [Original partial-failure download](resources/01-partial_failure_demo.py) — Reading resource with setup notes and wrapped code; do not run this file directly.
- [incident-check.txt](resources/02-incident-check.txt) — Separate observed partial-deployment state from an unsupported recovery assumption.

## Check your understanding

Recovery must account for partially changed systems and data.

## Next lesson

Next, put these decisions into an operator-facing runbook.

- [Runnable partial_failure_demo.py](practice/partial_failure_demo.py) — Extracted Python source; uses the standard-library SQLite module.

### Check the compatibility failure

From this lesson folder (`modules/08/lessons/40-partial-failures/`), run `python3 practice/partial_failure_demo.py` on Ubuntu. Order 101 is readable after the column is added but fails in the old reader once the new writer persists `held_for_review`. Order 102 remains readable and the SQL health probe still returns `ok`. The distinction is the point of the exercise: schema availability and a healthy probe do not prove compatibility with new stored values. The test runs against in-memory SQLite, not a live rollout.
