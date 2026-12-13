const { test } = require('node:test');
const assert = require('node:assert/strict');
const { mkdirSync, mkdtempSync, writeFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
test('stored bytes verify; tampering, wrong source and failed smoke block', () => {
 mkdirSync('reports',{recursive:true});
 const dir=mkdtempSync(join('reports','bundle-'));
 try {
  const file=join(dir,'result.json'), source='a'.repeat(40);
  const bytes=JSON.stringify({source_commit:source,total_cents:800,lock_sha256:'b'.repeat(64)});
  const hash=s=>createHash('sha256').update(s).digest('hex');
  const run=(digest,sha)=>spawnSync(process.execPath,['scripts/verify-bundle.cjs',file,digest,sha]);
  writeFileSync(file,bytes); assert.equal(run(hash(bytes),source).status,0);
  assert.notEqual(run(hash(bytes),'c'.repeat(40)).status,0);
  writeFileSync(file,bytes+' '); assert.notEqual(run(hash(bytes),source).status,0);
  const bad=bytes.replace('800','700'); writeFileSync(file,bad);
  assert.notEqual(run(hash(bad),source).status,0);
 } finally { rmSync(dir,{recursive:true,force:true}); }
});
