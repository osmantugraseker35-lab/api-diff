/** Compare observed shapes. Every array contributes a union of item shapes. */
function observe(value) {
  const types = new Set(), fields = new Map();
  let objects = 0, items;
  function feed(x, depth = 0) {
    if (depth > 128) throw new RangeError('128');
    const kind = x === null ? 'null' : Array.isArray(x) ? 'array' : typeof x;
    types.add(kind);
    if (kind === 'array') {
      for (const item of x) (items ??= observe()).feed(item, depth + 1);
    } else if (kind === 'object') {
      objects++;
      for (const [key, child] of Object.entries(x)) {
        if (!fields.has(key)) fields.set(key, { count: 0, shape: observe() });
        const field = fields.get(key);
        field.count++;
        field.shape.feed(child, depth + 1);
      }
    }
  }
  if (arguments.length) feed(value);
  return { types, fields, feed, get objects() { return objects; }, get items() { return items; } };
}

const label = shape => [...shape.types].sort().join(' | ');
const fieldPath = (path, key) => /^[a-zA-Z_]\w*$/.test(key)
  ? path + '.' + key : path + '[' + JSON.stringify(key) + ']';

export function compare(before, after) {
  const changes = [];
  function walk(a, b, path) {
    function report(kind, from, to) { changes.push({ path, kind, from, to }); }
    if (label(a) !== label(b)) report('type', label(a), label(b));
    if (a.items && b.items) walk(a.items, b.items, path + '[*]');
    if (!(a.objects && b.objects)) return;
    const keys = new Set([...a.fields.keys(), ...b.fields.keys()]);
    for (const key of [...keys].sort()) {
      const x = a.fields.get(key), y = b.fields.get(key), child = fieldPath(path, key);
      if (!x || !y) {
        changes.push({ path: child, kind: x ? 'removed' : 'added',
          from: x ? label(x.shape) : null, to: y ? label(y.shape) : null });
        continue;
      }
      if (x.count === a.objects && y.count < b.objects) {
        changes.push({ path: child, kind: 'partial', from: x.count + '/' + a.objects, to: y.count + '/' + b.objects });
      }
      walk(x.shape, y.shape, child);
    }
  }
  walk(observe(before), observe(after), '$');
  return changes;
}
