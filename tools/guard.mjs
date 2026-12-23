// Fail when the repo holds something this public site must never publish.
// Usage: node tools/guard.mjs [--no-banned-check]    scan the files git tracks, exit 1 on any hit
//        node tools/guard.mjs --selftest             prove on small fixtures that every check still bites
//
// Node standard library only, so it runs without npm install. The checks:
//   1. an old course folder (dbt, airflow, spark, snowflake, ai-agents) is back at the repo root
//   2. a file links a private course repo: a course with "public": false in courses.config.json.
//      Only the files in LINK_FIXTURES are left out of this check, because they hold its test links.
//   3. a file holds something that looks like a secret
//   4. a file, or a file name, has a banned word
//   5. no banned words were given, so check 4 could not run (--no-banned-check turns 4 and 5 off)
// A tracked file that cannot be read is a hit too.
//
// The banned words come from the BANNED_WORDS environment variable or from the untracked file
// tools/.banned-words, one per line, the same as in sync-lessons.mjs. Never commit them.
// A hit prints the check, the path and the line, never the text that was found: Actions logs are public.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OLD_FOLDERS = ['dbt', 'airflow', 'spark', 'snowflake', 'ai-agents'];
const BINARY = /\.(png|jpe?g|gif|webp|avif|ico|pdf|woff2?|ttf|otf|eot|zip|gz|mp[34]|webm|mov|wav)$/i;
// the only files that may hold a link to a private course repo: the two with the test links of this check
const LINK_FIXTURES = new Set(['tools/guard.mjs', 'tools/sync-lessons.mjs']);
// A browser also decodes HTML entities. shortcut: every numeric one, but of the named ones only the
// punctuation of a link; take a full table when a word can hide behind another named entity.
const NAMED = { amp: '&', sol: '/', colon: ':', period: '.', lowbar: '_', UnderBar: '_', commat: '@' };
const entities = s => s.replace(/&#(?:x0*([\da-f]{1,5})|0*(\d{1,6}));?|&(\w+);/gi, (m, hex, dec, name) => name ? NAMED[name] ?? m : String.fromCodePoint(hex ? parseInt(hex, 16) : +dec));

// The next five are copied from sync-lessons.mjs, which cannot be imported without npm install.
// Three changes: both patterns have the g flag, a private link may not go on into a longer repo name,
// and plain() also decodes HTML entities.
const privateLink = repos => new RegExp(String.raw`(?:github[\w.]*(?::\d+)?[/:\\]+[^\s<>"']*?|marks-mentorships(?:\.github\.io)?[/\\]+)(?:${repos.join('|')})(?![\w-])`, 'gi');
const SECRET = /sk-ant-[\w-]{16,}|\bsk-[A-Za-z0-9]{32,}|\bsk-(proj|svcacct|admin)-[\w-]{20,}|\bsk-(?=[\w-]*\d)[\w-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|glpat-[\w-]{20,}|npm_[A-Za-z0-9]{36}|A[KS]IA[0-9A-Z]{16}|AIza[\w-]{35}|xox[abp]-\d[\w-]{20,}|hooks\.slack\.com\/services\/T\w+\/B\w+\/\w{10,}|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}|https?:\/\/[^\s/:@<>"']+:[^\s/@<>"']+@|PRIVATE KEY-----(?:\s|\\+[nr]|(?:Proc-Type|DEK-Info):[^\n\\]*)*[A-Za-z0-9+/]{40}/g;
// Undo what hides a word from a search but not from a reader: percent-encoding, accents, full-width
// letters, invisible characters. shortcut: look-alike letters of other alphabets still pass.
const unescape = s => {
  const once = s.replace(/(?:%[\da-f]{2})+/gi, m => Buffer.from(m.replaceAll('%', ''), 'hex').toString());
  return once === s ? s : unescape(once);
};
const plain = s => unescape(entities(s)).normalize('NFKD').replace(/[\p{Cf}\p{DI}\p{M}]|(?!\s)\p{Cc}/gu, '').replace(/\s+/g, ' ');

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
  const PRIVATE = repos.length ? privateLink(repos) : /(?!)/g;
  const hits = [];
  // a path can hold a banned word itself, so every line goes through the same filter
  const hit = (what, file, line) => hits.push(plain(`${what}: ${file}${line ? ':' + line : ''}`).replace(banned ?? /(?!)/g, '[banned]'));

  if (!banned && !skip) hits.push('no banned words: set BANNED_WORDS (in GitHub Actions: the repository secret of that name) or create tools/.banned-words');
  for (const folder of OLD_FOLDERS) {
    if (existsSync(join(root, folder)) || files.some(f => f.toLowerCase().startsWith(folder + '/'))) hit('old course folder at the repo root', folder + '/');
  }
  for (const file of files) {
    if (banned && lines(banned, file, plain(file)).length) hit('banned word in a file name', file);
    let text;
    try {
      if (BINARY.test(file) || !statSync(join(root, file), { throwIfNoEntry: false })?.isFile()) continue;
      text = readFileSync(join(root, file), 'utf8');
    } catch {
      hit('could not read', file);
      continue;
    }
    const flat = plain(text);
    const checks = [['secret-looking string', SECRET], ['banned word', banned]];
    if (!LINK_FIXTURES.has(file)) checks.push(['link to a private course repo', PRIVATE]);
    for (const [what, re] of checks) for (const line of re ? lines(re, text, flat) : []) hit(what, file, line);
  }
  return hits;
}

// Each run builds a small site in a temp folder: a config, a clean page, and the files given.
// The banned word here is made up. The real list is never read.
function selftest() {
  const dir = mkdtempSync(join(tmpdir(), 'guard-'));
  const config = JSON.stringify({ courses: [{ repo: 'learn_dbt', public: false }, { repo: 'learn_sql', public: true }] });
  // links to a public repo, a repo whose name only starts like a private one, a class name that starts with sk-
  const clean = '<a href="https://github.com/marks-mentorships/learn_sql">SQL</a> marks-mentorships/learn_dbt-extras ANTHROPIC_API_KEY=sk-ant-... <i class="sk-toolbar-button-large"> https://marklearndata.com/courses/dbt/';
  const run = (extra = {}, env = 'zyxco', skip = false) => {
    const root = mkdtempSync(join(dir, 'site-'));
    const files = { 'tools/courses.config.json': config, 'index.html': clean, ...extra };
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(root, name)), { recursive: true });
      // null: a link to itself, which no user can read, root included
      if (text === null) symlinkSync(name, join(root, name));
      else writeFileSync(join(root, name), text);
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
    fails({ 'a.md': 'marks-mentorships&sol;learn&#95;dbt' }, [link + ': a.md']);
    fails({ 'a.md': 'marks-mentorships/learn&#x05F;dbt' }, [link + ': a.md']);
    fails({ 'a.md': 'gh repo clone marks-mentorships/learn_dbt' }, [link + ': a.md:1']);
    fails({ 'a.md': 'https://marks-mentorships.github.io/learn_dbt/' }, [link + ': a.md:1']);
    fails({ 'a.md': 'the repo marks-mentorships/learn_dbt.' }, [link + ': a.md:1']);
    fails({ 'tools/a.mjs': 'marks-mentorships/learn_dbt', '.github/workflows/a.yml': 'marks-mentorships/learn_dbt' }, [link + ': tools/a.mjs:1', link + ': .github/workflows/a.yml:1']);
    assert.deepEqual(run({ 'tools/guard.mjs': 'marks-mentorships/learn_dbt', 'tools/sync-lessons.mjs': 'marks-mentorships/learn_dbt', 'a.png': 'marks-mentorships/learn_dbt' }), [], 'the two fixture files and images are not scanned for links');
    fails({ loop: null }, ['could not read: loop']);
    // built in pieces, so this file does not trip its own check
    for (const secret of ['-----BEGIN OPENSSH ' + 'PRIVATE KEY-----\n' + 'a1'.repeat(20), 'ghp_' + 'a1'.repeat(18), 'github_pat_' + 'a1'.repeat(20), 'xoxb-' + '12'.repeat(12),
      'AKIA' + 'A1'.repeat(8), 'sk-ant-' + 'a1'.repeat(10), 'sk-' + 'a1'.repeat(16), 'sk-or-v1-' + 'a1'.repeat(12), 'https://user:' + 'a1b2c3@example.com/',
      // a key inside JSON (newlines written as \n) and an encrypted PEM key (header lines before the body)
      '-----BEGIN ' + 'PRIVATE KEY-----\\n' + 'a1'.repeat(20), '-----BEGIN RSA ' + 'PRIVATE KEY-----\nProc-Type: 4,ENCRYPTED\nDEK-Info: AES-128-CBC,0A1B\n\n' + 'a1'.repeat(20)]) {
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
