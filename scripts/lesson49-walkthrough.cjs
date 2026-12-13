// Offline-only operator rehearsal. No build, install, HTTP, target or credentials.
const { readFileSync, writeFileSync, mkdirSync, mkdtempSync, copyFileSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = resolve(__dirname, '..');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const receipt = JSON.parse(readFileSync(join(root,'fixtures/lesson49/receipt.json')));
const stored = join(root,'fixtures/lesson49/stored-result.json');
if (receipt.kind !== 'SYNTHETIC_OFFLINE_FIXTURE_NOT_A_RELEASE' ||
    receipt.artifact !== 'stored-result.json' || !/^[a-f0-9]{64}$/.test(receipt.sha256) ||
    !/^[a-f0-9]{40}$/.test(receipt.source_commit) || hash(readFileSync(stored)) !== receipt.sha256) {
  throw new Error('STOP: fixture does not match separately recorded receipt');
}
mkdirSync(join(root,'reports'),{recursive:true});
const output = mkdtempSync(join(root,'reports/lesson49-'));
const env = {...process.env}; delete env.NODE_TEST_CONTEXT;
const results = [];
function run(name, args, expected, diagnostic) {
  const result = spawnSync(process.execPath,args,{cwd:root,env,encoding:'utf8',timeout:15000});
  const log = (result.stdout || '') + (result.stderr || '');
  writeFileSync(join(output,name+'.log'),log);
  if (result.error || result.status !== expected || (diagnostic && !log.includes(diagnostic))) {
    throw new Error(`STOP: ${name}: expected status ${expected}, observed ${result.status}; inspect ${output}`);
  }
  results.push({name,exit_status:result.status,log:name+'.log'});
  console.log(`PASS ${name}: exit ${result.status}`);
}
const target = join(output,'candidate.json');
const verify = (file=target,sha=receipt.source_commit,digest=receipt.sha256) =>
  ['scripts/verify-bundle.cjs',file,digest,sha];
copyFileSync(stored,target);
run('stored-copy',verify(),0,'Verified stored bytes');
writeFileSync(target,readFileSync(target,'utf8')+' ');
run('tampered-copy',verify(),1,'checksum mismatch');
copyFileSync(stored,target);
run('wrong-source',verify(target,'c'.repeat(40)),1,'source or business smoke check failed');
const bad = JSON.parse(readFileSync(stored)); bad.total_cents=700;
const badBytes=JSON.stringify(bad); writeFileSync(target,badBytes);
// Even a matching checksum cannot make an incorrect business result pass.
run('failed-smoke',verify(target,receipt.source_commit,hash(badBytes)),1,'source or business smoke check failed');
run('missing-artifact',verify(join(output,'missing.json')),1,'ENOENT');
for (const name of ['clean','failed-test','missing-report','critical','wrong-source']) {
  run('gate-'+name,['scripts/check-gates.cjs',`fixtures/gates/${name}.json`,'fixtures/gates/trusted-identity.json'],name==='clean'?0:1,name==='clean'?'PASS:':'BLOCK:');
}
run('broken-assertion',['--test','fixtures/broken-change.cjs'],1,'ERR_ASSERTION');
copyFileSync(stored,target);
run('restored-original-copy',verify(),0,'Verified stored bytes');
if (hash(readFileSync(stored)) !== receipt.sha256) throw new Error('STOP: original fixture changed');
const record = {scope:'OFFLINE_SIMULATION_ONLY',node:process.version,
  documentation:'docs/LESSON49-OFFLINE.md',fixture_receipt:receipt,results,
  hosted_workflow:'NOT_RUN',deployment:'NOT_RUN',reviewer_approval:'NOT_OBSERVED',
  independent_fresh_operator:'NOT_ESTABLISHED',full_lesson49_result:'INCOMPLETE',
  recovery:'Restored original stored bytes; no rebuild and no new expected checksum'};
writeFileSync(join(output,'record.json'),JSON.stringify(record,null,2)+'\n');
console.log('OFFLINE_REHEARSAL_PASS: 12 expected outcomes; hosted lesson49 INCOMPLETE');
console.log('Evidence: '+output);
