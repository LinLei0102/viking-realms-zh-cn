#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scriptRel = 'viking-realms.zh-CN.user.js';
const scriptPath = path.join(root, scriptRel);
const git = (args, options = {}) => spawnSync('git', args, { cwd: root, encoding: 'utf8', ...options });
const fail = message => { console.error('[pre-commit] ' + message); process.exit(1); };
const syntaxCheck = label => {
  const r = spawnSync(process.execPath, ['--check', scriptPath], { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) { console.error(r.stderr || ''); fail(label + ': JavaScript syntax validation failed'); }
};
const parseVersion = text => {
  const m = /^\/\/ @version\s+(\d+)\.(\d+)\.(\d+)/m.exec(text || '');
  return m ? m.slice(1).map(Number) : null;
};
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const nextPatch = v => v[0] + '.' + v[1] + '.' + (v[2] + 1);

if (!fs.existsSync(scriptPath)) fail('release script is missing');
syntaxCheck('initial validation');
const hasHead = git(['cat-file', '-e', 'HEAD:' + scriptRel]).status === 0;
if (hasHead && git(['diff', '--cached', '--quiet', 'HEAD', '--', scriptRel]).status === 0) {
  console.log('[pre-commit] release script unchanged; syntax OK');
  process.exit(0);
}
let text = fs.readFileSync(scriptPath, 'utf8');
const current = parseVersion(text);
if (!current) fail('cannot read @version from release script');
const previous = hasHead ? parseVersion(git(['show', 'HEAD:' + scriptRel]).stdout) : null;
if (hasHead && previous && cmp(current, previous) <= 0) {
  const next = nextPatch(previous);
  const before = text;
  text = text.replace(/(\/\/ @version\s+)\d+\.\d+\.\d+/, '$1' + next);
  text = text.replace(/(var DATA = \{"version":")[^"]+/, '$1' + next);
  text = text.replace(/(var VERSION = DATA\.version \|\| ')[^']+/, '$1' + next);
  for (const token of ['// @version      ' + next, '"version":"' + next + '"', "DATA.version || '" + next + "'"]) {
    if (!text.includes(token)) fail('failed to update every version field to ' + next + ' (' + token + ')');
  }
  if (text === before) fail('version did not change');
  fs.writeFileSync(scriptPath, text, 'utf8');
  const add = git(['add', '--', scriptRel]);
  if (add.status !== 0) { console.error(add.stderr || ''); fail('could not stage updated release script'); }
  syntaxCheck('post-bump validation');
  console.log('[pre-commit] syntax OK; auto-bumped ' + previous.join('.') + ' -> ' + next);
} else {
  console.log('[pre-commit] syntax OK; version already increased to ' + current.join('.'));
}
