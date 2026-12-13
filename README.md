# CI/CD with GitHub Actions: Build Safe Software Delivery Pipelines

Emmanuel Corels Academy

Follow one application from its first pull-request check to a documented release and recovery exercise. Guided builds and deliberate failure cases help you see not just how a pipeline runs, but whether it stops the right changes, preserves the identity of what was tested, and gives operators enough evidence to act. You’ll finish with a reusable workflow and a final project that promotes one stored artifact through staging to a controlled production-like training environment. The course assumes you can work with GitHub pull requests, a tested application, and basic command-line tools; it focuses on delivery automation rather than introductory Git.

## Using these materials

Work through the modules in order. Each lesson page identifies its objective and supplied resources. Read setup instructions in each resource before running commands; examples can be lesson-specific rather than parts of one runnable application. Use an isolated practice environment and synthetic data, not production credentials or systems. Cloud and hosted-service exercises may incur charges; review prerequisites and cleanup instructions first.

Expected results in exercises are expectations, not a claim that a test was executed on your machine. Retain your observations and compare them with the stated checks.

## Runnable offline practice track

Start with the [offline lab](docs/OFFLINE-LAB.md) for the locked Node application, failure fixtures, inert GitHub Actions templates, release gates, and stored-artifact handoff. This track does not run a hosted workflow or deploy anything.

## Curriculum

### 1. Opening orientation

- [1. Course Introduction and Landing-Page Video](modules/01/lessons/01-course-introduction-and-landing-page-video/README.md)

### 2. Stage 1: Workflow foundations

- [2. Events and jobs](modules/02/lessons/02-events-and-jobs/README.md)
- [3. Runners](modules/02/lessons/03-runners/README.md)
- [4. Steps and expressions](modules/02/lessons/04-steps-and-expressions/README.md)
- [5. First check](modules/02/lessons/05-first-check/README.md)
- [6. Guided build: Workflow foundations](modules/02/lessons/06-guided-build-workflow-foundations/README.md)
- [7. Challenge and review: Workflow foundations](modules/02/lessons/07-challenge-and-review-workflow-foundations/README.md)

### 3. Stage 2: Build artifacts and caching

- [8. Reproducible builds](modules/03/lessons/08-reproducible-builds/README.md)
- [9. Artifacts](modules/03/lessons/09-artifacts/README.md)
- [10. Caching](modules/03/lessons/10-caching/README.md)
- [11. Retention](modules/03/lessons/11-retention/README.md)
- [12. Guided build: Build artifacts and caching](modules/03/lessons/12-guided-build-build-artifacts-and-caching/README.md)
- [13. Challenge and review: Build artifacts and caching](modules/03/lessons/13-challenge-and-review-build-artifacts-and-caching/README.md)

### 4. Stage 3: Workflow reuse and matrices

- [14. Reusable workflows](modules/04/lessons/14-reusable-workflows/README.md)
- [15. Composite actions](modules/04/lessons/15-composite-actions/README.md)
- [16. Matrix jobs](modules/04/lessons/16-matrix-jobs/README.md)
- [17. Concurrency](modules/04/lessons/17-concurrency/README.md)
- [18. Guided build: Workflow reuse and matrices](modules/04/lessons/18-guided-build-workflow-reuse-and-matrices/README.md)
- [19. Challenge and review: Workflow reuse and matrices](modules/04/lessons/19-challenge-and-review-workflow-reuse-and-matrices/README.md)

### 5. Stage 4: Secrets and trust boundaries

- [20. Token permissions](modules/05/lessons/20-token-permissions/README.md)
- [21. Federated identity](modules/05/lessons/21-federated-identity/README.md)
- [22. Untrusted inputs](modules/05/lessons/22-untrusted-inputs/README.md)
- [23. Dependency integrity](modules/05/lessons/23-dependency-integrity/README.md)
- [24. Guided build: Secrets and trust boundaries](modules/05/lessons/24-guided-build-secrets-and-trust-boundaries/README.md)
- [25. Challenge and review: Secrets and trust boundaries](modules/05/lessons/25-challenge-and-review-secrets-and-trust-boundaries/README.md)

### 6. Stage 5: Environments and approvals

- [26. Environment configuration](modules/06/lessons/26-environment-configuration/README.md)
- [27. Promotion gates](modules/06/lessons/27-promotion-gates/README.md)
- [28. Protected deployment](modules/06/lessons/28-protected-deployment/README.md)
- [29. Artifact identity](modules/06/lessons/29-artifact-identity/README.md)
- [30. Guided build: Environments and approvals](modules/06/lessons/30-guided-build-environments-and-approvals/README.md)
- [31. Challenge and review: Environments and approvals](modules/06/lessons/31-challenge-and-review-environments-and-approvals/README.md)

### 7. Stage 6: Security and quality gates

- [32. Security scans](modules/07/lessons/32-security-scans/README.md)
- [33. Test reporting](modules/07/lessons/33-test-reporting/README.md)
- [34. Thresholds](modules/07/lessons/34-thresholds/README.md)
- [35. Gate verification](modules/07/lessons/35-gate-verification/README.md)
- [36. Guided build: Security and quality gates](modules/07/lessons/36-guided-build-security-and-quality-gates/README.md)
- [37. Challenge and review: Security and quality gates](modules/07/lessons/37-challenge-and-review-security-and-quality-gates/README.md)

### 8. Stage 7: Rollback and failure recovery

- [38. Deployment verification](modules/08/lessons/38-deployment-verification/README.md)
- [39. Rollback action](modules/08/lessons/39-rollback-action/README.md)
- [40. Partial failures](modules/08/lessons/40-partial-failures/README.md)
- [41. Runbook](modules/08/lessons/41-runbook/README.md)
- [42. Guided build: Rollback and failure recovery](modules/08/lessons/42-guided-build-rollback-and-failure-recovery/README.md)
- [43. Challenge and review: Rollback and failure recovery](modules/08/lessons/43-challenge-and-review-rollback-and-failure-recovery/README.md)

### 9. Stage 8: Capstone delivery pipeline

- [44. End-to-end promotion](modules/09/lessons/44-end-to-end-promotion/README.md)
- [45. Audit evidence](modules/09/lessons/45-audit-evidence/README.md)
- [46. Operational ownership](modules/09/lessons/46-operational-ownership/README.md)
- [47. Review](modules/09/lessons/47-review/README.md)
- [48. Guided build: Capstone delivery pipeline](modules/09/lessons/48-guided-build-capstone-delivery-pipeline/README.md)
- [49. Challenge and review: Capstone delivery pipeline](modules/09/lessons/49-challenge-and-review-capstone-delivery-pipeline/README.md)
