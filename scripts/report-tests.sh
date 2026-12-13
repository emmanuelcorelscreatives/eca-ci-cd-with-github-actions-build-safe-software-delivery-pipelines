#!/usr/bin/env bash
set -euo pipefail
mkdir -p reports
rm -f reports/test-results.xml reports/test-output.txt
# Leave both logs on failure while retaining the Node process's nonzero status.
node --test --test-reporter=spec --test-reporter=junit \
  --test-reporter-destination=stdout --test-reporter-destination=reports/test-results.xml \
  test/*.test.cjs 2>&1 | tee reports/test-output.txt
test -s reports/test-results.xml
