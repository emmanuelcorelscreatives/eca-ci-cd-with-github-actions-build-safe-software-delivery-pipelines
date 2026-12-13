# 36. Guided build: Security and quality gates

[Course index](../../../../README.md)

## Learning objective

Run a deliberately failing release candidate through the integrated release gates.

## Materials

- [Integrated gate job example](resources/01-Integrated-gate-job-example.txt) — Copy the scan and quality steps into the corresponding jobs of the existing release workflow without replacing its trigger, build, deployments, or approvals.
- [Known-bad candidate file](resources/02-Known-bad-candidate-file.txt) — Provide a deterministic quality-gate failure on a separate candidate branch.
- [Candidate run evidence sheet](resources/03-Candidate-run-evidence-sheet.txt) — Keep the candidate, gate conclusions, diagnostic files, and recorded target state together for comparison.

## Check your understanding

The integrated gates have processed a known-bad candidate.

## Next lesson

Next, verify independently that the candidate did not reach the production-like target.

**Runnable companion:** [offline delivery practice](../../../../docs/OFFLINE-LAB.md). The original downloads listed on this page are reference material; local evidence is not hosted run evidence.
