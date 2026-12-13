// Dependency-free syntax validation, not a substitute for a style/security linter.
const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { execFileSync } = require('node:child_process');
for (const dir of ['src', 'scripts', 'test']) {
  for (const file of readdirSync(dir).filter(p => /\.(cjs|mjs)$/.test(p))) {
    execFileSync(process.execPath, ['--check', join(dir, file)], { stdio: 'inherit' });
  }
}
console.log('JavaScript syntax checks passed');
