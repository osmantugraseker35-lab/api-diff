import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { compare } from './docs/compare.mjs';

test('values and order', () => assert.deepEqual(compare({a: 1, b: true}, {b: false, a: 4}), []));
test('root', () => assert.deepEqual(compare(null, 1), [{path:'$',kind:'type',from:'null',to:'number'}]));
test('array union', () => assert.deepEqual(compare([1,'a'],['b',3]), []));
test('empty array has no evidence', () => assert.deepEqual(compare([{a:1}],[]), []));
test('partial', () => assert.deepEqual(compare([{a:1}], [{a:2}, {}]), [
  {path:'$[*].a',kind:'partial',from:'1/1',to:'1/2'}]));
test('ambiguous keys', () => assert.equal(compare({}, {'a.b':1})[0].path, '$["a.b"]'));
test('prototype', () => assert.equal(compare(JSON.parse('{"__proto__":1}'), {})[0].kind, 'removed'));
test('nested', () => assert.equal(compare({x:[[1]]},{x:[[null]]})[0].path, '$.x[*][*]'));
test('depth', () => assert.throws(() => compare([], JSON.parse('['.repeat(130)+'0'+']'.repeat(130))), RangeError));
test('CLI', () => {
  const run = (...args) => spawnSync(process.execPath, ['cli.mjs', ...args], {encoding:'utf8'});
  assert.equal(run('a.json').status, 2);
  assert.equal(run('cli.mjs','old.json').status, 2);
  assert.equal(run('old.json','plus.json').status, 0);
  assert.equal(run('old.json','plus.json','--siki').status, 1);
  const diff = run('plus.json','old.json','--json');
  assert.equal(diff.status, 1);
  assert.equal(JSON.parse(diff.stdout)[0].kind, 'removed');
});
test('CLI dili', () => {
  const run = (...args) => spawnSync(process.execPath, ['cli.mjs', ...args], {encoding:'utf8'});
  assert.match(run('old.json','plus.json').stdout, /^Added \$\.name/);
  assert.match(run('old.json','plus.json','--lang','tr').stdout, /^Eklendi \$\.name/);
  assert.match(run('old.json','old.json').stdout, /^No structural difference/);
  assert.match(run('old.json','old.json','--dil','tr').stdout, /^Yapısal fark bulunamadı/);
  assert.match(run('a.json').stderr, /old\.json new\.json/);
  assert.equal(run('old.json','plus.json','--lang','de').status, 2);
});
test('--strict, --siki ile aynı', () => {
  const run = (...args) => spawnSync(process.execPath, ['cli.mjs', ...args], {encoding:'utf8'});
  assert.equal(run('old.json','plus.json','--strict').status, 1);
  assert.equal(run('old.json','plus.json','--siki').status, 1);
  assert.match(run('--help').stdout, /--strict/);
  assert.doesNotMatch(run('--help').stdout, /--siki/);
  assert.match(run('--help','--lang','tr').stdout, /--siki/);
});
