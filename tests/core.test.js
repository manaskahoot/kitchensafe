const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../core.js');

function memoryStorage(initial = null, shouldThrow = false) {
  return {
    getItem() { if (shouldThrow) throw new Error('storage unavailable'); return initial; },
    setItem(_key, value) { if (shouldThrow) throw new Error('quota exceeded'); this.value = value; }
  };
}

test('normalizes malformed and partial saved data', () => {
  const data = core.normalizeData({ temperatures: [{ temperature: 2 }] });
  assert.equal(data.temperatures.length, 1);
  assert.equal(Array.isArray(data.incidents), true);
  assert.equal(data.tasks.length, 4);
});

test('loads defaults when storage is unavailable or invalid', () => {
  assert.equal(core.loadData(memoryStorage('{bad json')).tasks.length, 4);
  assert.equal(core.loadData(memoryStorage(null, true)).tasks.length, 4);
});

test('reports failed writes instead of silently claiming success', () => {
  assert.equal(core.saveData(memoryStorage(null, true), {}), false);
  const storage = memoryStorage();
  assert.equal(core.saveData(storage, { ok: true }), true);
  assert.deepEqual(JSON.parse(storage.value), { ok: true });
});

test('formats local calendar dates without UTC conversion', () => {
  const date = new Date(2026, 0, 5, 23, 30);
  assert.equal(core.localDate(date), '2026-01-05');
});

test('escapes HTML special characters', () => {
  assert.equal(core.escapeHtml(`<script a="b">'`), '&lt;script a=&quot;b&quot;&gt;&#39;');
});

test('neutralizes spreadsheet formula prefixes in CSV cells', () => {
  assert.equal(core.csvCell('=1+1'), '"\'=1+1"');
  assert.equal(core.csvCell('normal, text'), '"normal, text"');
  assert.equal(core.csvCell('say "hi"'), '"say ""hi"""');
});
