# 18. Guided build: Workflow reuse and matrices

[Course index](../../../../README.md)

## Learning objective

Refactor shared checks and execute the project’s bounded test matrix.

## Materials

- [.github/actions/prepare-node/action.yml](resources/01-github-actions-prepare-node-action.yml) — Local composite action for the repeated Node setup and clean dependency installation.
- [.github/workflows/reusable-checks.yml](resources/02-github-workflows-reusable-checks.yml) — Called workflow with a declared input and output, separate lint and test logs, and read-only repository access.
- [.github/workflows/pr-validation.yml](resources/03-github-workflows-pr-validation.yml) — Pull-request caller that runs exactly two Node configurations and cancels obsolete runs of the same pull request.
- [Run evidence notes](resources/04-Run-evidence-notes.txt) — Record the real completed run and the refactor choices without inventing a result.

## Check your understanding

The checks are reusable and still show which configuration failed.

## Next lesson

Next, test whether the refactor concealed a failure or inherited access.

**Runnable companion:** [offline delivery practice](../../../../docs/OFFLINE-LAB.md). The original downloads listed on this page are reference material; local evidence is not hosted run evidence.
