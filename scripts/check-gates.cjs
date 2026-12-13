const { readFileSync } = require('node:fs');
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
function evaluate(candidate, expected) {
  const failures = [];
  if (!candidate || !expected || !sha(expected.source_commit) ||
      !digest(expected.sha256) || typeof expected.artifact !== 'string' || !expected.artifact) {
    return ['missing trusted identity'];
  }
  for (const key of ['source_commit', 'artifact', 'sha256']) {
    if (candidate[key] !== expected[key]) failures.push(`identity mismatch: ${key}`);
  }
  const tests = candidate.tests;
  if (!tests || tests.status !== 'success' || tests.report !== true ||
      !Number.isSafeInteger(tests.passed) || tests.passed < 1 || tests.failed !== 0 ||
      tests.skipped !== 0) failures.push('test gate incomplete or failed');
  const security = candidate.security;
  if (!security || security.status !== 'success' || !Array.isArray(security.findings)) {
    failures.push('security gate incomplete');
  } else {
    for (const finding of security.findings) {
      if (!finding || !['runtime','development'].includes(finding.scope) ||
          !['low','moderate','high','critical'].includes(finding.severity)) {
        failures.push('malformed security finding');
      } else if (finding.scope === 'runtime' && ['high','critical'].includes(finding.severity)) {
        failures.push('runtime vulnerability blocks release');
      }
    }
  }
  return failures;
}
if (require.main === module) {
  try {
    const [candidate, expected, ...extra] = process.argv.slice(2);
    if (!candidate || !expected || extra.length) throw new Error('usage: npm run gate -- CANDIDATE.json TRUSTED-IDENTITY.json');
    const failures = evaluate(JSON.parse(readFileSync(candidate)), JSON.parse(readFileSync(expected)));
    if (failures.length) throw new Error(failures.join('; '));
    console.log('PASS: offline candidate policy and identity (not a deployment approval)');
  } catch (error) { console.error(`BLOCK: ${error.message}`); process.exitCode = 1; }
}
module.exports = { evaluate };
