# 35. Gate verification

[Course index](../../../../README.md)

## Learning objective

Seed one blocking failure and show that its gate prevents the promotion job.

## Materials

- [.github/workflows/gate-verification.yml](resources/01-github-workflows-gate-verification.yml) — Copyable, isolated pull-request fixture with one deliberately failing gate and a non-deploying downstream promotion marker.
- [Gate verification record](resources/02-Gate-verification-record.txt) — Capture a prediction and the evidence from one actual pull-request run.

## Check your understanding

A seeded failure stops the downstream promotion path.

## Next lesson

Next, run a complete failing candidate through the integrated gates.

**Runnable companion:** [offline delivery practice](../../../../docs/OFFLINE-LAB.md). The original downloads listed on this page are reference material; local evidence is not hosted run evidence.
