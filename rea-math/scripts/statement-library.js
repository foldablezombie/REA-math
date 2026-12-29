'use strict';
// The import graph is frozen before reading the proof. No use of proof-map
// edges, selected lemmas, or theorem bodies to choose library declarations.
const fs = require('node:fs');
const { mask, parse, digest } = require('./lean');
const { checkout } = require('./resource-index');

function indexLibrary(manifest, directory, imports) {
  const lock = fs.readFileSync(manifest, 'utf8');
  const { pkg, revision, files, readSource } = checkout(directory, JSON.parse(lock));
  const provenance = { package: pkg.name, revision, manifest: digest(lock) };
  const pending = new Set(imports);
  const byLeaf = new Map();
  for (const mod of pending) {
    const file = mod.replaceAll('.', '/') + '.lean';
    if (!files.has(file)) continue;
    const text = mask(readSource(file).toString());
    for (const [, name] of text.matchAll(/^\s*(?:(?:public|meta)\s+)*import\s+(?:all\s+)?([\p{L}\p{N}_'.]+)/gmu))
      pending.add(name);
    for (const [, name] of text.matchAll(/\b(?:def|abbrev|class|structure|inductive)\s+([\p{L}\p{N}_'.!?]+)/gu)) {
      const leaf = name.split('.').at(-1);
      if (!byLeaf.has(leaf)) byLeaf.set(leaf, new Set());
      byLeaf.get(leaf).add(file);
    }
  }
  const { activeScope, scopeLines } = require('./statement-scope');
  const cache = new Map(), directives = new Map();
  function lookup(leaf) {
    const matches = [];
    const candidates = byLeaf.get(leaf);
    if (!candidates || candidates.size > 32) return matches;
    for (const file of candidates) {
      if (!cache.has(file)) {
        const bytes = readSource(file);
        const text = mask(bytes.toString().replace(/\r\n?/g, '\n'));
        const lines = text.split('\n');
        const sha256 = digest(bytes);
        const { nodes } = parse(file, text);
        directives.set(file, scopeLines(lines, nodes));
        const declarations = nodes
          .filter(n => !n.private && ['def','abbrev','structure','inductive','class'].includes(n.kind))
          .map(({ name, kind, start, end }) => ({
            origin: 'library', name, kind, file, start, end, sha256, code: lines.slice(start - 1, end).join('\n').trim(),
          }));
        cache.set(file, declarations);
      }
      for (const d of cache.get(file)) if (d.name.split('.').at(-1) === leaf) matches.push(d);
    }
    return matches;
  }
  return { provenance, lookup, scopeOf: (n, body) => activeScope(directives.get(n.file), n.start, body) };
}
module.exports = { indexLibrary };
