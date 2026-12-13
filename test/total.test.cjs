const { test } = require('node:test');
const assert = require('node:assert/strict');
const { total } = require('../src/total.cjs');
test('adds item prices', () => assert.equal(total([300,400]),700));
test('includes delivery fee', () => assert.equal(total([300,400],100),800));
test('empty basket and zero fee', () => assert.equal(total([]),0));
test('rejects invalid input and overflow', () => {
  for (const input of [[-1],[0.5],['300'],[NaN],null]) assert.throws(() => total(input));
  assert.throws(() => total([Number.MAX_SAFE_INTEGER],1));
});
test('lesson 33 defect remains demonstrable', () => {
  const defective = require('../fixtures/total-defective.cjs');
  assert.equal(defective.total([3,4],1),7);
  assert.notEqual(defective.total([3,4],1),8);
});
test('lesson 5 add example', async () => {
  const { add } = await import('../src/add.mjs');
  assert.equal(add(2,2),4);
});
