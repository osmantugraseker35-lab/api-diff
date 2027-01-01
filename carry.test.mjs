import { test } from 'node:test';
import assert from 'node:assert/strict';

const session = new Map();
const store = map => ({ getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)), removeItem: k => map.delete(k) });

// app.mjs yalnız bu kadarına dokunuyor; her çağrı sayfayı yeniden açar.
async function open(lang) {
  const node = () => ({ value: '', textContent: '', href: '', listeners: {}, children: [], append(...c) { this.children.push(...c); },
    replaceChildren() { this.children = []; }, focus() {}, addEventListener(type, f) { this.listeners[type] = f; } });
  const nodes = {};
  const el = id => nodes[id] ??= node();
  Object.assign(globalThis, {
    NodeFilter: {},
    location: { search: `?lang=${lang}`, href: `http://x/?lang=${lang}` },
    localStorage: store(new Map()), sessionStorage: store(session),
    document: { documentElement: {}, body: {}, getElementById: el, querySelector: el, querySelectorAll: () => [], createElement: node, createTreeWalker: () => ({ nextNode: () => false }) },
  });
  await import(`./docs/app.mjs?${Math.random()}`);
  return el;
}

test('dil değişince yazılan ve sonucu kalır', async () => {
  let el = await open('en');
  el('a').value = '{"mine":1}';
  el('b').value = '{"mine":"1"}';
  el('go').onclick();
  el('lang').listeners.click();
  el = await open('tr');
  assert.deepEqual([el('a').value, el('b').value], ['{"mine":1}', '{"mine":"1"}']);
  assert.equal(el('summary').textContent, '1 yapısal fark');
});

test('karşılaştırılmamış yazı sonuçsuz kalır', async () => {
  let el = await open('en');
  el('a').value = 'yarım {';
  el('a').oninput();
  el('lang').listeners.click();
  el = await open('tr');
  assert.equal(el('a').value, 'yarım {');
  assert.equal(el('summary').textContent, 'Sonuç için karşılaştırın.');
});
