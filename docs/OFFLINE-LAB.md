# Start here: safe delivery rehearsal (offline)

Use this app from the repository root. Prerequisites: Git checkout, Node.js 22 or 24, npm and Bash. Linux examples use `sha256sum`; macOS can use `shasum -a 256`. No remote, GitHub account, port, credentials, cloud resource or third-party package is required. The pre-existing lesson downloads illustrate hosted tasks and are retained for reference; use the commands here for offline practice.

## 1–3. Validate, build, reuse (lessons 5–19)

```bash
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run lint                      # Node syntax only (not ESLint)
npm test                         # all regular tests pass
node --test fixtures/broken-change.cjs  # deliberately exits 1, actual 4 vs expected 5
```

Compare the assertion diagnostic to the fixture title; do not add the fixture to normal discovery. Lesson 33's missing delivery fee survives separately in `fixtures/total-defective.cjs`. The repaired app totals in integer cents: items 300 + 400 plus fee 100 give 800. The same lock, app and tests are used in every workflow template. Open `examples/github/workflows/pr-validation.yml` and trace the matrix input (22 and 24) into `reusable-checks.yml` and its `prepare-node` action. Verify ordinary `pull_request`, read-only contents permission and no inherited secrets. The files are intentionally **not** under `.github`; do not activate them for this lab.

## 4–6. Trust, artifacts, and gates (lessons 20–37)

```bash
node scripts/check-offline-dependencies.cjs
bash scripts/report-tests.sh
npm run gate -- fixtures/gates/clean.json fixtures/gates/trusted-identity.json
npm run gate -- fixtures/gates/failed-test.json fixtures/gates/trusted-identity.json
npm run gate -- fixtures/gates/missing-report.json fixtures/gates/trusted-identity.json
npm run gate -- fixtures/gates/critical.json fixtures/gates/trusted-identity.json
npm run gate -- fixtures/gates/wrong-source.json fixtures/gates/trusted-identity.json
```

Expected: inventory reports zero third-party npm packages; the test gate writes readable `reports/test-output.txt` and nonempty `reports/test-results.xml`. Only the clean fixture exits 0. The other four must exit 1 and explain why. Inspect `needs` in `examples/github/workflows/release.yml`: quality and inventory precede build, staging verification and promotion verification. No dependent job overrides a failed prerequisite. In `gate-verification.yml`, trace the same failed-test fixture to the gate job: its nonzero exit should skip the dependent marker if ever run in an authorized hosted sandbox. Offline, verify the fixture exit and inspect the `needs` edge; do not record a hosted skip as observed. A zero-package inventory is **not** a vulnerability scan, and the gate JSON fixtures are **not** live findings. The fixture evaluator models the policy decision separately from the template's real command exits. Test failure or incomplete evidence is non-waivable; the offline evaluator also blocks all high and critical runtime findings. Lesson 34's documented high-risk exception review is a separate human exercise, not a bypass implemented here.

## 7–8. Recover and hand off the same stored bytes (lessons 38–49)

Use a clean Git checkout; the build refuses a dirty checkout or a mismatched CI source SHA. These commands create only ignored local files and simulate verification, not deployment:

```bash
source_sha=$(git rev-parse HEAD)
npm run build
mkdir -p release/stored retrieved/staging retrieved/promotion
cp dist/result.json release/stored/result.json
checksum=$(sha256sum release/stored/result.json | cut -d ' ' -f1)
cp release/stored/result.json retrieved/staging/result.json
node scripts/verify-bundle.cjs retrieved/staging/result.json "$checksum" "$source_sha"
cp release/stored/result.json retrieved/promotion/result.json
node scripts/verify-bundle.cjs retrieved/promotion/result.json "$checksum" "$source_sha"
printf ' ' >> retrieved/promotion/result.json
node scripts/verify-bundle.cjs retrieved/promotion/result.json "$checksum" "$source_sha"
```

Expected: two successful verifications with the same build-record checksum, then a checksum mismatch/nonzero exit after changing only the retrieved copy. Stop promotion; copy `release/stored/result.json` over `retrieved/promotion/result.json` and rerun the same verification command. It should exit 0 with the original checksum. Never rebuild or replace the trusted checksum to make a mismatch pass. SHA-256 compares bytes to a separately recorded value; it does not establish who produced the record. In the template, the build job supplies the checksum and artifact name for both consumers. A hosted environment approval, reviewer identity, external scanner, advisory freshness and an actual deployment are **not** provided. Action versions follow the course materials and were not resolved remotely. Lesson 23’s example hashes are unverified, not approved pins; a full-length hash does not establish provenance. Before any separately authorized hosted use, verify canonical commit and release ownership, review action entry points and confirm that each pinned action supports the inputs and runner in use.

Record source SHA, checksum, test report, gate outcome, both verification outcomes and the controlled failure in the lesson 45 evidence worksheet. For lesson 49, ask a fresh operator to reproduce the offline path using only this start page, then record observed conditions and any missing hosted evidence as **UNRESOLVED**. For database and schema rollback limits use the separately supplied lesson 40/42 Python practices, not the JSON copy exercise.

### Artifact contracts in the original materials

These are separate examples, not interchangeable workflow files. Lesson 12 packages `app-<run>-<attempt>-<sha>.tar.gz` with `SHA256SUMS`. Lesson 29 expects `release.tar.gz` and `release.tar.gz.sha256` plus a separately recorded archive digest and file checksum. Lesson 30 expects a static site (`site/index.html`), `SHA256SUMS`, and `source-commit.txt` in `site-release`; its Pages example is not a consumer of the Lesson 12 Node archive or this lab’s `result.json`. If reviewing a proposed integration, identify the producing job, expected files, trusted checksum source and consuming job together. Do not rename a downloaded file or recompute its expected checksum to make a mismatched contract appear valid.
