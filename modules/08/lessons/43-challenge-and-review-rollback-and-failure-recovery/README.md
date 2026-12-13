# 43. Challenge and review: Rollback and failure recovery

[Course index](../../../../README.md)

## Learning objective

Confirm the previous version is healthy without masking a data incompatibility.

## Materials

- [ops/recovery-card.json](resources/01-ops-recovery-card.json) — Provides the expected version, health result, business smoke result, and supported data states for the recovery challenge.
- [review-evidence/recovery-evidence.json](resources/02-review-evidence-recovery-evidence.json) — Supplies deterministic recorded observations for the challenge review without representing them as a live production result.
- [recovery-review-commands.txt](resources/03-recovery-review-commands.txt) — Provides the exact retrieval and comparison commands used during the lesson.
- [review-evidence/recovery-review.md](resources/04-review-evidence-recovery-review.md) — Records the recovery decision, supporting observations, unresolved data limit, ownership, and approved next action.
- [rollback-acceptance-runbook-section.md](resources/05-rollback-acceptance-runbook-section.md) — Adds an explicit acceptance and stopping rule to the recovery runbook.

## Check your understanding

The previous version’s health is checked, and data limits remain explicit.

## Next lesson

Next, run the complete promotion sequence as one capstone workflow.
