import { compare } from './compare.mjs';
const requested = new URLSearchParams(location.search).get('lang');
let saved;
try { saved = localStorage.getItem('sapma-lang'); } catch {}
const en = (['tr', 'en'].includes(requested) ? requested : saved) !== 'tr';
const el = id => document.getElementById(id);
const t = (tr, english) => en ? english : tr;
document.documentElement.lang = t('tr','en');
const labels = {
  title: t('JSON’da ne değişti?', 'What changed in the JSON?'),
  intro: t('İki API yanıtını karşılaştır. Veriler tarayıcında kalır.', 'Compare two API responses. Your data stays in this tab.'),
  before: t('ÖNCE', 'BEFORE'), after: t('SONRA', 'AFTER'),
  go: t('Karşılaştır →','Compare →'), swap: t('⇄ Yer değiştir','⇄ Swap'),
  example: t('Örneği yükle','Load example'), home: t('← Tüm projeler','← All projects'),
  note: t('Yalnızca alanlar ve türler incelenir. Boş dizilerden öğe türü çıkarılamaz. Örnekler API sözleşmesini garanti etmez.',
    'Only fields and types are checked. Empty arrays reveal no item types. Samples cannot establish an API contract.'),
  notice: t('Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.','Software, models and documentation may contain errors. Verify results and back up your data before important operations. To the extent permitted by applicable law, I accept no liability for calculation errors, incomplete or incorrect results, data loss, user mistakes or other damage arising from use of this material.')
};
for (const [id, value] of Object.entries(labels)) el(id).textContent = value;
if (en) {
  document.querySelector('.editor summary').textContent = 'Use in VS Code and Visual Studio';
  document.querySelector('.editor-info').textContent = 'Open the new JSON file, run Sapma, then select the previous file. Requires Node.js 24+.';
  document.querySelector('.editor-action').textContent = 'In VS Code, right-click and choose Sapma. In Visual Studio, add Sapma under Tools → External Tools.';
  document.querySelector('.editor-help').textContent = 'Setup';
  el('lang').href = '?lang=tr';
  el('lang').textContent = 'Türkçe';
  el('home').href = '/en/';
}
const a = el('a'), b = el('b'), out = el('out'), summary = el('summary');
const names = { removed:t('− Silindi','− Removed'), added:t('+ Eklendi','+ Added'),
  type:t('↔ Tür değişti','↔ Type changed'), partial:t('≈ Kısmen eksik','≈ Partially missing') };
function reset() {
  out.replaceChildren();
  summary.textContent = t('Sonuç için karşılaştırın.', 'Compare to see results.');
}
function run() {
  reset();
  const values = [];
  for (const input of [a,b]) {
    try { values.push(JSON.parse(input.value)); }
    catch {
      summary.textContent = (input === a ? labels.before : labels.after) + t(' alanındaki JSON geçersiz.', ' contains invalid JSON.');
      input.focus();
      return;
    }
  }
  let changes;
  try { changes = compare(...values); }
  catch (err) {
    if (!(err instanceof RangeError)) throw err;
    summary.textContent = t('En fazla 128 düzey desteklenir.', 'Maximum depth is 128.');
    return;
  }
  summary.textContent = changes.length + t(' yapısal fark',' structural change' + (changes.length === 1 ? '' : 's'));
  for (const {kind, path, from, to} of changes.slice(0,500)) {
    const row = document.createElement('div');
    row.className = 'row';
    for (const [tag,text] of [['b',names[kind]],['code',path],['code',(from ?? '—') + ' → ' + (to ?? '—')]]) {
      const cell = document.createElement(tag);
      cell.className = kind;
      cell.textContent = text;
      row.append(cell);
    }
    out.append(row);
  }
  if (changes.length > 500) out.append(t('İlk 500 fark gösteriliyor.', 'Showing first 500 changes.'));
}
function example() {
  a.value = JSON.stringify({ id: 42, name: 'Ada', address: {city:'İzmir', zip:'35000'} }, null, 2);
  b.value = JSON.stringify({ id: '42', name: 'Ada', address: {city:'İzmir'}, active:true }, null, 2);
  run();
}
el('go').onclick = run;
el('swap').onclick = () => { [a.value,b.value] = [b.value,a.value]; run(); };
el('example').onclick = example;
a.oninput = b.oninput = reset;
example();

el('lang').addEventListener('click', () => {
  const next = en ? 'tr' : 'en';
  try { localStorage.setItem('sapma-lang', next); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  el('lang').href = url.href;
});
