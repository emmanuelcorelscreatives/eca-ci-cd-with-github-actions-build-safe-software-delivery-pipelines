# 33. Test reporting

[Course index](../../../../README.md)

## Learning objective

Publish a readable test result and retain diagnostic output from a failed run.

## Materials

- [src/total.cjs](resources/01-src-total.cjs.txt) — Small application function with the deliberate delivery-fee defect used in the demonstration.
- [test/total.test.cjs](resources/02-test-total.test.cjs.txt) — One passing test and one deliberately failing test with a specific expected and actual value.
- [scripts/write-test-summary.cjs](resources/03-scripts-write-test-summary.cjs.txt) — Write a readable, bounded excerpt to the GitHub Actions job summary without treating a failed test as successful.
- [.github/workflows/validation.yml](resources/04-github-workflows-validation.yml) — Complete pull-request example that keeps a failed test visible while publishing its summary and retaining its diagnostics.

## Check your understanding

A failed test leaves enough evidence to investigate.

## Next lesson

Next, decide which findings block a release and how exceptions are recorded.

**Runnable companion:** [offline delivery practice](../../../../docs/OFFLINE-LAB.md). The original downloads listed on this page are reference material; local evidence is not hosted run evidence.
