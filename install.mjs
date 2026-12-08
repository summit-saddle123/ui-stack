#!/usr/bin/env node
// ui-stack installer — copies the bundled skills into one or more skill roots.
// Validates every SKILL.md first. Never silently overwrites; never hard-deletes.
//
//   node install.mjs                        # install into the default roots
//   node install.mjs --target <dir>         # install into one root (repeatable)
//   node install.mjs --only ui-stack,hallmark
//   node install.mjs --dry                  # report, copy nothing
//   node install.mjs --force                # overwrite a differing skill (backs it up first)
//   node install.mjs --check                # validate the bundle only
//   node install.mjs --remove --target <dir># move shipped skills to _trash-<ts>

import { readFileSync, readdirSync, existsSync, mkdirSync, cpSync, renameSync, statSync } from 'node:fs';
import { join, dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'skills');
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d = null) => {
  const i = argv.indexOf(`--${n}`);
  return i === -1 ? d : argv[i + 1];
};
const opts = (n) => {
  const out = [];
  argv.forEach((a, i) => { if (a === `--${n}` && argv[i + 1]) out.push(argv[i + 1]); });
  return out;
};

const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const C = { g: '\x1b[32m', r: '\x1b[31m', y: '\x1b[33m', d: '\x1b[2m', x: '\x1b[0m' };

// ---------- validate ----------
function frontmatter(file) {
  const text = readFileSync(file, 'utf8');
  if (!text.startsWith('---')) return null;
  const end = text.indexOf('\n---', 3);
  if (end === -1) return null;
  return { raw: text.slice(3, end), body: text.slice(end + 4) };
}

const shipped = readdirSync(SRC).filter((n) => statSync(join(SRC, n)).isDirectory()).sort();
const errors = [];
const meta = new Map();

for (const name of shipped) {
  const file = join(SRC, name, 'SKILL.md');
  if (!existsSync(file)) { errors.push(`${name}: no SKILL.md`); continue; }
  const fm = frontmatter(file);
  if (!fm) { errors.push(`${name}: SKILL.md has no YAML frontmatter`); continue; }
  const declared = (fm.raw.match(/^name:\s*(.+)$/m) || [, ''])[1].trim().replace(/^["']|["']$/g, '');
  if (declared !== name) errors.push(`${name}: frontmatter name is "${declared}", directory is "${name}"`);
  if (!/^description:/m.test(fm.raw)) errors.push(`${name}: no description`);
  if (!fm.body.trim()) errors.push(`${name}: empty body`);
  // scripts must stay executable-by-node, not executable files: report the tools present
  const scripts = existsSync(join(SRC, name, 'scripts'))
    ? readdirSync(join(SRC, name, 'scripts')).filter((f) => f.endsWith('.mjs')).length : 0;
  meta.set(name, { scripts });
}

if (errors.length) {
  console.error(`${C.r}validation failed (${errors.length})${C.x}`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log(`${C.g}ok${C.x} ${shipped.length} skills validated`);
for (const [name, m] of meta) {
  if (m.scripts) console.log(`  ${C.d}${name}: ${m.scripts} node script(s)${C.x}`);
}

if (flag('check')) process.exit(0);

// ---------- targets ----------
const only = opt('only') ? opt('only').split(',').map((s) => s.trim()).filter(Boolean) : null;
const selected = only ? shipped.filter((n) => only.includes(n)) : shipped;
for (const n of only ?? []) if (!shipped.includes(n)) { console.error(`${C.r}unknown skill: ${n}${C.x}`); process.exit(1); }

const defaults = [join(homedir(), '.agents', 'skills'), join(homedir(), '.claude', 'skills')];
const roots = opts('target').length ? opts('target').map((p) => resolve(p)) : defaults;
const dry = flag('dry');
const force = flag('force');
const remove = flag('remove');

console.log(`\nskills: ${selected.length} of ${shipped.length}${only ? ` (${selected.join(', ')})` : ''}`);
console.log(`targets: ${roots.join('  ·  ')}${dry ? `  ${C.y}[dry]${C.x}` : ''}\n`);

let copied = 0, skipped = 0, backed = 0;

for (const root of roots) {
  if (!dry) mkdirSync(root, { recursive: true });

  if (remove) {
    const trash = join(root, `_trash-ui-stack-${ts}`);
    let moved = 0;
    for (const name of selected) {
      const dst = join(root, name);
      if (!existsSync(dst)) continue;
      if (!dry) { mkdirSync(trash, { recursive: true }); renameSync(dst, join(trash, name)); }
      moved++;
    }
    console.log(`${dry ? 'would move' : 'moved'} ${moved} skill(s) from ${root} -> ${basename(trash) || trash}`);
    continue;
  }

  for (const name of selected) {
    const src = join(SRC, name);
    const dst = join(root, name);
    const srcSkill = readFileSync(join(src, 'SKILL.md'));

    if (existsSync(dst)) {
      const dstSkillPath = join(dst, 'SKILL.md');
      const same = existsSync(dstSkillPath) && readFileSync(dstSkillPath).equals(srcSkill);
      if (same && !force) { skipped++; continue; }
      if (!same && !force) {
        console.log(`  ${C.y}differs${C.x} ${name} in ${root} — rerun with --force to replace (it will be backed up)`);
        skipped++;
        continue;
      }
      if (!dry) {
        const backup = `${dst}.bak-${ts}`;
        renameSync(dst, backup);
        backed++;
        console.log(`  ${C.d}backed up${C.x} ${name} -> ${basename(backup)}`);
      }
    }
    if (!dry) cpSync(src, dst, { recursive: true, force: true });
    copied++;
    console.log(`  ${C.g}${dry ? 'would install' : 'installed'}${C.x} ${name} -> ${dst}`);
  }
}

console.log(`\n${dry ? '[dry] ' : ''}copied ${copied} · unchanged ${skipped} · backed up ${backed}`);
if (!dry && copied) {
  console.log(`\nRestart the harness (or reload skills) so the new skills appear in the catalog.`);
  console.log(`Router: skills/ui-stack/SKILL.md — it replaces ibelick's ui-skills-root, which needed npx ui-skills.`);
}
