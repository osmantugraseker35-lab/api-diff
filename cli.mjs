#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { compare } from './docs/compare.mjs';
import { parseArgs } from 'node:util';

const usage = 'node cli.mjs eski.json yeni.json [--json] [--siki]';
try {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    json: { type: 'boolean' }, siki: { type: 'boolean' }, help: { type: 'boolean', short: 'h' }
  } });
  if (values.help) console.log(usage);
  else {
    if (positionals.length !== 2) throw new Error(usage);
    const read = name => {
      const text = readFileSync(name, 'utf8');
      try { return JSON.parse(text.replace(/^\uFEFF/, '')); }
      catch { throw new Error(name + ' geçerli JSON içermiyor.'); }
    };
    const changes = compare(...positionals.map(read));
    const titles = { type: 'Tür değişti', removed: 'Silindi', added: 'Eklendi', partial: 'Bazı kayıtlarda eksik' };
    if (values.json) console.log(JSON.stringify(changes, null, 2));
    else if (!changes.length) console.log('Yapısal fark bulunamadı.');
    else for (const c of changes) console.log(titles[c.kind], c.path, c.from ?? '—', '→', c.to ?? '—');
    if (changes.some(c => values.siki || c.kind !== 'added')) process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof RangeError ? 'En fazla 128 düzey desteklenir.' : error.message);
  process.exitCode = 2;
}
