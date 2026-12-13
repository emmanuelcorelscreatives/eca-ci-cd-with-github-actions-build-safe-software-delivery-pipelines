const { test } = require('node:test');
const assert = require('node:assert/strict');
test('deliberately wrong total: expected 5, actual 4', () => assert.equal(2+2,5));
