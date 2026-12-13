# 19. Challenge and review: Workflow reuse and matrices

[Course index](../../../../README.md)

## Learning objective

Confirm reused checks preserve clear failures and do not gain implicit secret access.

## Materials

- [Reuse-boundary probe files](resources/01-Reuse-boundary-probe-files.txt) — Copyable example for a Node application that already has package.json, package-lock.json, and a working npm test script; adapt the existing matrix and test command when those differ.
- [Reuse review record](resources/02-Reuse-review-record.txt) — Record the real diagnostic result and the declared caller-to-reusable-workflow access path without copying secret values.

## Check your understanding

Reuse has not traded away diagnostic clarity or explicit access.

## Next lesson

Next, reduce the permissions available to individual jobs.
