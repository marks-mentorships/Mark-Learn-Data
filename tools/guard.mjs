// Fail when the repo holds something this public site must never publish.
// Usage: node tools/guard.mjs [--no-banned-check]    scan the files git tracks, exit 1 on any hit
//        node tools/guard.mjs --selftest             prove on small fixtures that every check still bites
//
// Node standard library only, so it runs without npm install. The checks:
//   1. an old course folder (dbt, airflow, spark, snowflake, ai-agents) is back at the repo root
//   2. a file links a private course repo: a course with "public": false in courses.config.json.
//      tools/ and .github/ are left out of this check, because they hold the patterns themselves.
//   3. a file holds something that looks like a secret
//   4. a file, or a file name, has a banned word
//   5. no banned words were given, so check 4 could not run (--no-banned-check turns 4 and 5 off)
//
// The banned words come from the BANNED_WORDS environment variable or from the untracked file
// tools/.banned-words, one per line, the same as in sync-lessons.mjs. Never commit them.
// A hit prints the check, the path and the line, never the text that was found: Actions logs are public.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OLD_FOLDERS = ['dbt', 'airflow', 'spark', 'snowflake', 'ai-agents'];
const BINARY = /\.(png|jpe?g|gif|webp|avif|ico|pdf|woff2?|ttf|otf|eot|zip|gz|mp[34]|webm|mov|wav)$/i;
// private key header, GitHub, Slack, AWS, then Anthropic and OpenAI (sk-ant-, sk-proj- and plain sk-)
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgh[pos]_[A-Za-z0-9]{30,}|\bgithub_pat_\w{30,}|\bxox[abp]-\d[\w-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bsk-[\w-]{20,}/g;

// The next three are copied from sync-lessons.mjs, which cannot be imported without npm install.
// Undo what hides a word from a search but not from a reader: percent-encoding, accents, full-width
// letters, invisible characters. shortcut: look-alike letters of other alphabets still pass.
const unescape = s => {
  const once = s.replace(/(?:%[\da-f]{2})+/gi, m => Buffer.from(m.replaceAll('%', ''), 'hex').toString());
  return once === s ? s : unescape(once);
};
const plain = s => unescape(s).normalize('NFKD').replace(/[\p{Cf}\p{DI}\p{M}]|(?!\s)\p{Cc}/gu, '').replace(/\s+/g, ' ');

// A RegExp for the words that must never be published, or null when there are none.
function bannedWords(env, file) {
  const words = (env?.trim() || (existsSync(file) ? readFileSync(file, 'utf8') : '')).split(/[\n,]/).map(w => w.trim()).filter(Boolean);
  return words.length ? new RegExp(words.flatMap(w => [w, plain(w)]).map(w => w.replace(/[^\w\s]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|'), 'gi') : null;
}

// The lines where re matches. A match that only shows after plain() has no line number: 0.
const lines = (re, text, flat) => {
  const found = [...text.matchAll(re)].map(m => text.slice(0, m.index).split('\n').length);
  return found.length || !flat.match(re) ? found : [0];
};

// Check the files (paths from root, as git ls-files prints them). Returns one line per hit.
function guard(root, files, env, skip) {
  const banned = skip ? null : bannedWords(env, join(root, 'tools/.banned-words'));
  const repos = JSON.parse(readFileSync(join(root, 'tools/courses.config.json'), 'utf8')).courses.filter(c => !c.public).map(c => c.repo.replace(/\W/g, '\\$&'));
  const PRIVATE = repos.length ? new RegExp(`github\\.com[/:]marks-mentorships/(?:${repos.join('|')})(?![\\w-])`, 'gi') : /(?!)/g;
  const hits = [];
  // a path can hold a banned word itself, so every line goes through the same filter
  const hit = (what, file, line) => hits.push(plain(`${what}: ${file}${line ? ':' + line : ''}`).replace(banned ?? /(?!)/g, '[banned]'));

  if (!banned && !skip) hits.push('no banned words: set BANNED_WORDS (in GitHub Actions: the repository secret of that name) or create tools/.banned-words');
  for (const folder of OLD_FOLDERS) {
    if (existsSync(join(root, folder)) || files.some(f => f.toLowerCase().startsWith(folder + '/'))) hit('old course folder at the repo root', folder + '/');
  }
  for (const file of files) {
    if (banned && lines(banned, file, plain(file)).length) hit('banned word in a file name', file);
    if (BINARY.test(file) || !statSync(join(root, file), { throwIfNoEntry: false })?.isFile()) continue;
    const text = readFileSync(join(root, file), 'utf8');
    const flat = plain(text);
    const checks = [['secret-looking string', SECRET], ['banned word', banned]];
    if (!/^(tools|\.github)\//.test(file)) checks.push(['link to a private course repo', PRIVATE]);
    for (const [what, re] of checks) for (const line of re ? lines(re, text, flat) : []) hit(what, file, line);
  }
  return hits;
}

// Each run builds a small site in a temp folder: a config, a clean page, and the files given.
// The banned word here is made up. The real list is never read.
function selftest() {
  const dir = mkdtempSync(join(tmpdir(), 'guard-'));
  const config = JSON.stringify({ courses: [{ repo: 'learn_dbt', public: false }, { repo: 'learn_sql', public: true }] });
  const clean = '<a href="https://github.com/marks-mentorships/learn_sql">SQL</a> ANTHROPIC_API_KEY=sk-ant-... https://marklearndata.com/courses/dbt/';
  const run = (extra = {}, env = 'zyxco', skip = false) => {
    const root = mkdtempSync(join(dir, 'site-'));
    const files = { 'tools/courses.config.json': config, 'index.html': clean, ...extra };
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(root, name)), { recursive: true });
      writeFileSync(join(root, name), text);
    }
    return guard(root, Object.keys(files), env, skip);
  };
  const fails = (extra, hits, env, skip) => {
    const got = run(extra, env, skip);
    assert.deepEqual(got, hits, 'guard missed ' + Object.keys(extra));
    assert.ok(!/zyxco/i.test(got.join()), 'the banned word was printed');
  };
  try {
    assert.deepEqual(run(), [], 'a clean site must pass');
    fails({ 'dbt/index.html': 'x' }, ['old course folder at the repo root: dbt/']);
    const link = 'link to a private course repo';
    fails({ 'a.md': 'see\nhttps://github.com/marks-mentorships/learn_dbt' }, [link + ': a.md:2']);
    fails({ 'a.md': 'git clone git@github.com:marks-mentorships/learn_dbt.git' }, [link + ': a.md:1']);
    fails({ 'a.md': 'HTTPS://GITHUB.COM/MARKS-MENTORSHIPS/LEARN_DBT' }, [link + ': a.md:1']);
    fails({ 'a.md': 'https://github.com/marks-mentorships/learn%5Fdbt' }, [link + ': a.md']);
    assert.deepEqual(run({ 'tools/a.mjs': 'github.com/marks-mentorships/learn_dbt', 'a.png': 'github.com/marks-mentorships/learn_dbt' }), [], 'tools/ and images are not scanned for links');
    // built in pieces, so this file does not trip its own check
    for (const secret of ['-----BEGIN OPENSSH ' + 'PRIVATE KEY-----', 'ghp_' + 'a1'.repeat(18), 'github_pat_' + 'a1'.repeat(20), 'xoxb-' + '12'.repeat(12),
      'AKIA' + 'A1'.repeat(8), 'sk-ant-' + 'a1'.repeat(10), 'sk-' + 'a1'.repeat(12)]) {
      fails({ 'tools/a.mjs': 'key = ' + secret }, ['secret-looking string: tools/a.mjs:1']);
    }
    fails({ 'a.md': 'made at ZyxCo' }, ['banned word: a.md:1']);
    fails({ 'img/Zyxco-logo.png': '' }, ['banned word in a file name: img/[banned]-logo.png']);
    fails({}, ['no banned words: set BANNED_WORDS (in GitHub Actions: the repository secret of that name) or create tools/.banned-words'], '');
    assert.deepEqual(run({ 'a.md': 'zyxco' }, '', true), [], '--no-banned-check must pass without words');
    fails({ 'a.md': 'git@github.com:marks-mentorships/learn_dbt' }, [link + ': a.md:1'], '', true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log('guard: selftest passed');
}

const args = process.argv.slice(2);
if (args.includes('--selftest')) selftest();
else {
  const skip = args.includes('--no-banned-check');
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }).split('\0').filter(Boolean);
  const hits = guard(ROOT, files, process.env.BANNED_WORDS, skip);
  if (skip) console.log('guard: banned word check skipped (--no-banned-check)');
  for (const line of hits) console.error('guard: ' + line);
  console.log(`guard: ${files.length} files checked, ${hits.length} ${hits.length === 1 ? 'hit' : 'hits'}`);
  process.exit(hits.length ? 1 : 0);
}
