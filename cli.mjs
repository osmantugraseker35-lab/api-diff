#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { compare } from './docs/compare.mjs';
import { parseArgs } from 'node:util';

const texts = {
  en: {
    usage: 'node cli.mjs old.json new.json [--json] [--strict] [--lang en|tr]\n\n  --strict  exit with 1 on added fields too',
    invalid: name => name + ' does not contain valid JSON.',
    titles: { type: 'Type changed', removed: 'Removed', added: 'Added', partial: 'Missing in some records' },
    same: 'No structural difference.',
    depth: 'Maximum depth is 128.',
  },
  tr: {
    usage: 'node cli.mjs eski.json yeni.json [--json] [--siki] [--lang en|tr]\n\n  --siki  eklenen alanlarda da çıkış kodu 1',
    invalid: name => name + ' geçerli JSON içermiyor.',
    titles: { type: 'Tür değişti', removed: 'Silindi', added: 'Eklendi', partial: 'Bazı kayıtlarda eksik' },
    same: 'Yapısal fark bulunamadı.',
    depth: 'En fazla 128 düzey desteklenir.',
  },
};
let t = texts.en;
try {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    json: { type: 'boolean' }, strict: { type: 'boolean' }, siki: { type: 'boolean' }, lang: { type: 'string' }, dil: { type: 'string' }, help: { type: 'boolean', short: 'h' }
  } });
  const wanted = values.lang ?? values.dil ?? 'en';
  if (!Object.hasOwn(texts, wanted)) throw new Error(wanted + ': tr, en');
  t = texts[wanted];
  if (values.help) console.log(t.usage);
  else {
    if (positionals.length !== 2) throw new Error(t.usage);
    const read = name => {
      const text = readFileSync(name, 'utf8');
      try { return JSON.parse(text.replace(/^\uFEFF/, '')); }
      catch { throw new Error(t.invalid(name)); }
    };
    const changes = compare(...positionals.map(read));
    if (values.json) console.log(JSON.stringify(changes, null, 2));
    else if (!changes.length) console.log(t.same);
    else for (const c of changes) console.log(t.titles[c.kind], c.path, c.from ?? '—', '→', c.to ?? '—');
    if (changes.some(c => values.strict || values.siki || c.kind !== 'added')) process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof RangeError ? t.depth : error.message);
  process.exitCode = 2;
}
