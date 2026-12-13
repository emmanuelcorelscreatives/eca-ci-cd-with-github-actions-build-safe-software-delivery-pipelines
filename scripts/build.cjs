const { mkdirSync, writeFileSync, readFileSync } = require('node:fs');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { total } = require('../src/total.cjs');
const source = execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim();
if (!/^[a-f0-9]{40}$/.test(source)) throw new Error('full source SHA required');
if (process.env.GITHUB_SHA && process.env.GITHUB_SHA !== source) throw new Error('source SHA does not match checkout');
if (execFileSync('git', ['status', '--porcelain'], {encoding:'utf8'}).trim()) {
  throw new Error('build requires a clean tracked checkout');
}
const result = { source_commit: source, total_cents: total([300,400],100),
  lock_sha256: createHash('sha256').update(readFileSync('package-lock.json')).digest('hex') };
mkdirSync('dist', { recursive:true });
writeFileSync('dist/result.json', JSON.stringify(result, null, 2) + '\n');
console.log('Built dist/result.json: total_cents=800');
