const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const [file, expectedDigest, expectedSource] = process.argv.slice(2);
if (!file || !/^[a-f0-9]{64}$/.test(expectedDigest || '') || !/^[a-f0-9]{40}$/.test(expectedSource || '')) {
  throw new Error('usage: node scripts/verify-bundle.cjs FILE TRUSTED_SHA256 SOURCE_SHA');
}
const bytes = readFileSync(file);
if (createHash('sha256').update(bytes).digest('hex') !== expectedDigest) throw new Error('checksum mismatch');
const result = JSON.parse(bytes);
if (result.source_commit !== expectedSource || result.total_cents !== 800 || !/^[a-f0-9]{64}$/.test(result.lock_sha256)) {
  throw new Error('source or business smoke check failed');
}
console.log('Verified stored bytes, source identity and business smoke result (offline simulation)');
