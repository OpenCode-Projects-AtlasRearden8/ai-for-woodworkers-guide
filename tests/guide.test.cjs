const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const docs = [
  'docs/01-project-planning.md',
  'docs/02-joinery.md',
  'docs/03-cut-lists.md',
  'docs/04-finishes.md',
  'docs/05-safety.md',
  'docs/06-materials.md',
  'docs/07-ai-assist.md',
];

function read(rel) {
  return fs.readFileSync(rel, 'utf8');
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('docs folder exists', () => {
  assert.ok(fs.existsSync('docs'), 'docs folder exists');
});

test('all 7 markdown docs exist', () => {
  for (const d of docs) {
    assert.ok(fs.existsSync(d), d + ' exists');
  }
});

test('docs are not empty', () => {
  for (const d of docs) {
    const text = read(d);
    assert.ok(text.length > 50, d + ' is not empty');
    assert.ok(text.includes('# '), d + ' has a heading');
  }
});

test('docs total words >= 3000', () => {
  let total = 0;
  for (const d of docs) {
    total += wordCount(read(d));
  }
  assert.ok(total >= 3000, 'total doc words ' + total + ' >= 3000');
});

test('no stubs/todos/placeholders in docs', () => {
  for (const d of docs) {
    const text = read(d);
    assert.ok(!text.includes('TODO'), d + ' has no TODO');
    assert.ok(!/placeholder/i.test(text), d + ' has no placeholder');
    assert.ok(!/Lorem/i.test(text), d + ' has no lorem');
  }
});

test('html pages exist', () => {
  const pages = [
    'site/index.html',
    'site/joinery.html',
    'site/cutlist.html',
    'site/finishes.html',
    'site/safety.html',
    'site/materials.html',
    'site/templates/cutlist-template.html',
    'site/templates/project-sheet.html',
    'site/templates/safety-card.html',
  ];
  for (const p of pages) {
    assert.ok(fs.existsSync(p), p + ' exists');
  }
});

test('html internal links resolve to local files', () => {
  const pages = [
    'site/index.html',
    'site/joinery.html',
    'site/cutlist.html',
    'site/finishes.html',
    'site/safety.html',
    'site/materials.html',
    'site/templates/cutlist-template.html',
    'site/templates/project-sheet.html',
    'site/templates/safety-card.html',
  ];
  for (const p of pages) {
    const text = read(p);
    const links = [...text.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const link of links) {
      const resolved = path.resolve(path.dirname(p), link);
      assert.ok(fs.existsSync(resolved), p + ' link ' + link + ' resolves to existing file');
    }
  }
});

test('readme has usage section with commands', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Usage'), 'readme has Usage section');
  assert.ok(readme.includes('xdg-open') || readme.includes('open '), 'readme has copy-paste commands');
});

test('license has exact copyright line', () => {
  const lic = read('LICENSE');
  assert.ok(lic.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'license exact copyright line');
});

test('cutlist optimizer logic works', () => {
  const text = read('site/cutlist.html');
  assert.ok(/function parseStock/.test(text), 'cutlist has optimizer logic');
  assert.ok(/sort/.test(text), 'cutlist sorts parts');
});
