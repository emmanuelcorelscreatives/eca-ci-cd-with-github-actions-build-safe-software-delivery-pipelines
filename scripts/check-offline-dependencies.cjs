// This check is only valid for this lab's zero-dependency application.
// It must not be substituted for a real advisory scan in another project.
const { readFileSync } = require('node:fs');
const pkg = JSON.parse(readFileSync('package.json'));
const lock = JSON.parse(readFileSync('package-lock.json'));
for (const key of ['dependencies','devDependencies','peerDependencies','optionalDependencies','workspaces']) {
  if (Object.keys(pkg[key] ?? {}).length || Object.keys(lock.packages?.['']?.[key] ?? {}).length) {
    throw new Error('unexpected dependency or workspace; needs real dependency review');
  }
}
if (lock.lockfileVersion !== 3 || Object.keys(lock.packages ?? {}).join() !== '' ||
    Object.keys(lock.packages ?? {}).length !== 1 || lock.packages['']?.name !== pkg.name ||
    lock.packages['']?.version !== pkg.version || Object.keys(lock.dependencies ?? {}).length) {
  throw new Error('lock is not the expected dependency-free lock');
}
console.log('Offline inventory: zero third-party npm packages; no advisory service queried');
