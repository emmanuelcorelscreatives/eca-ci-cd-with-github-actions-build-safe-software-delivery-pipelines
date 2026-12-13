const { test } = require('node:test');
const assert = require('node:assert/strict');
const { evaluate } = require('../scripts/check-gates.cjs');
const { spawnSync } = require('node:child_process');
const expected = require('../fixtures/gates/trusted-identity.json');
const good = require('../fixtures/gates/clean.json');
test('complete candidate accepted', () => assert.deepEqual(evaluate(good,expected),[]));
for (const name of ['failed-test','missing-report','critical','wrong-source']) {
  test(`${name} blocks`, () => {
    assert.ok(evaluate(require(`../fixtures/gates/${name}.json`),expected).length);
    const result = spawnSync(process.execPath,['scripts/check-gates.cjs',`fixtures/gates/${name}.json`,'fixtures/gates/trusted-identity.json']);
    assert.equal(result.status,1);
    assert.match(result.stderr.toString(),/BLOCK:/);
  });
}
for (const status of ['failure','cancelled','skipped','timed_out','unknown']) {
  test(`incomplete test status ${status} blocks`, () => {
    const candidate = structuredClone(good); candidate.tests.status = status;
    assert.ok(evaluate(candidate,expected).length);
  });
}
test('missing, malformed, empty and skipped results fail closed', () => {
  for (const change of [c=>delete c.tests,c=>c.tests.passed=0,c=>c.tests.skipped=1,
    c=>c.tests.failed='0',c=>delete c.security,c=>c.security.findings=[{}],
    c=>c.security.status='cancelled',c=>c.sha256='c'.repeat(64),c=>c.artifact='different']) {
    const candidate = structuredClone(good); change(candidate);
    assert.ok(evaluate(candidate,expected).length);
  }
  assert.ok(evaluate(null,expected).length);
  assert.ok(evaluate(good,{}).length);
});
test('high runtime cannot be bypassed by an exception field', () => {
 const candidate = structuredClone(good);
 candidate.security.findings=[{scope:'runtime',severity:'high'}];
 candidate.exception={approved:true};
 assert.ok(evaluate(candidate,expected).length);
});
test('deliberate broken change returns real nonzero test status', () => {
 // A nested Node test runner must not inherit the parent's runner context.
 const env = {...process.env}; delete env.NODE_TEST_CONTEXT;
 const result=spawnSync(process.execPath,['--test','fixtures/broken-change.cjs'],{env});
 assert.equal(result.status,1); assert.match(result.stdout.toString(),/ERR_ASSERTION/);
});
