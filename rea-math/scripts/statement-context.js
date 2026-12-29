'use strict';
const { mask, digest } = require('./lean');
const { check } = require('./arithmetic');
const { statementOf } = require('./question');

const kinds = new Set(['def', 'abbrev', 'class', 'inductive', 'structure']);
const { activeScope, scopeLines, binders, terms, forbidden } = require('./statement-scope');
const reserved = new Set('def abbrev structure class inductive namespace public private noncomputable protected where variable Type Sort Prop True False fun forall exists let match if then else with in do deriving extends _'.split(' '));
const limit = 32000;

function safeDefinition(entry) {
  if (!kinds.has(entry.kind) || typeof entry.code !== 'string' || entry.code.length > 5000 ||
      forbidden.test(entry.code) || mask(entry.code) !== entry.code) return false;
  const head = entry.code.match(/^(?:@\[[^\]\n]+\]\s*)*(?:(?:noncomputable|private|public|protected|nonrec)\s+)*(def|abbrev|class|structure|inductive)\s+([^\s:([{]+)/u);
  if (entry.code.endsWith(':=')) return false;
  if (!head || head[1] !== entry.kind || !('.' + entry.name).endsWith('.' + head[2].replace(/^_root_\./, ''))) return false;
  if (/\n\s*(?:@[[]|set_option|open|import|end|namespace|section|variable|attribute|export|notation|infix|def |abbrev )/u.test(entry.code)) return false;
  return !['def','abbrev'].includes(entry.kind) || entry.code.includes(':=') || /\n\s*\|/.test(entry.code);
}

function resolve(name, owner, opened, candidates) {
  const ns = owner.name.split('.').slice(0, -1);
  if (name.startsWith('_root_.')) return candidates.filter(d => d.name === name.slice(7));
  for (let i = ns.length; i >= 0; i--) {
    const key = [...ns.slice(0, i), name].join('.');
    const exact = candidates.filter(d => d.name === key);
    if (exact.length) return exact;
  }
  return candidates.filter(d => opened.some(space => d.name === space + '.' + name));
}

// Only the statement and definition bodies supply search terms. No traversal
// of node.deps, proof routes, exported maps, or the target proof text.
function build(graph, sources, open, options = {}) {
  const goal = graph.nodes.find(n => n.name === graph.target);
  const statement = statementOf(graph, sources, open, options.syntax);
  const files = new Map(), modules = new Map(graph.modules.map(m => [m.file, m]));
  const lines = file => {
    if (!files.has(file)) files.set(file, mask(sources[file].replace(/\r\n?/g, '\n')).split('\n'));
    return files.get(file);
  };
  const directives = new Map();
  function scopeOf(node, text) {
    if (!directives.has(node.file)) directives.set(node.file,
      scopeLines(lines(node.file), graph.nodes.filter(n => n.file === node.file)));
    return activeScope(directives.get(node.file), node.start, text);
  }
  const scope = scopeOf(goal, statement);
  const local = new Map();
  for (const node of graph.nodes) {
    if (!kinds.has(node.kind)) continue;
    const leaf = node.name.split('.').at(-1);
    if (!local.has(leaf)) local.set(leaf, []);
    local.get(leaf).push(node);
  }
  const imported = new Set(), reachable = new Set([goal.file]);
  for (const file of reachable) {
    const mod = modules.get(file);
    for (const child of mod.local) reachable.add(child);
    for (const name of mod.imports) if (!modules.has(name.replaceAll('.', '/') + '.lean')) imported.add(name);
  }
  const saved = options.snapshot;
  const library = saved?.library ? {
    provenance: saved.library,
    lookup: leaf => saved.definitions.filter(d => d.origin === 'library' && d.name.split('.').at(-1) === leaf),
  } : options.library ? require('./statement-library').indexLibrary(options.manifest, options.library, imported) : null;
  // Retain only the names of unavailable external matches. Their rejected
  // bodies are never copied. This keeps omissions stable without a checkout.
  const unavailable = [], rejected = new Set(saved?.unavailable);
  const definitions = [], seen = new Set(), omitted = new Set();
  let budget = limit - statement.length - scope.variables.join(' ').length - 1200;
  const queue = [{ owner: goal, text: statement, scope, depth: 0 }];
  const bare = statement.match(/^(?:¬\s*)?([\p{L}_][\p{L}\p{M}\p{N}_.'!?]*)$/u)?.[1];
  let resolved = false;
  for (const { owner, text, scope, depth } of queue) {
    const visible = new Set([owner.file]);
    if (owner.origin !== 'library')
      for (const file of visible) for (const child of modules.get(file).local) visible.add(child);
    const input = [...scope.variables, text].join('\n');
    const bound = binders(input);
    for (const token of new Set(terms(input))) {
      if (reserved.has(token) || bound.has(token.split('.')[0]) || token === owner.name) continue;
      const leaf = token.split('.').at(-1);
      const available = owner.origin === 'library' ? [] : (local.get(leaf) || []).filter(n =>
        n.file === owner.file ? n.start < owner.start : !n.private && visible.has(n.file));
      let matches = resolve(token, owner, scope.opened, available);
      const key = owner.name + '/' + token;
      const skip = () => {
        omitted.add(token);
        if (!matches.length || matches[0].origin === 'library') unavailable.push(key);
      };
      if (!matches.length && library) {
        if (rejected.has(key)) { skip(); continue; }
        matches = resolve(token, owner, scope.opened, library.lookup(leaf));
      }
      if (matches.length !== 1) {
        if (matches.length > 1) skip();
        else if (token === bare) omitted.add(token);
        continue;
      }
      const n = matches[0];
      if (seen.has(n.name)) continue;
      const external = n.origin === 'library';
      const entry = external ? { ...n, origin: 'library' } : {
        origin: 'project', name: n.name, file: n.file, kind: n.kind, start: n.start, end: n.end,
        sha256: modules.get(n.file).sha256,
        code: lines(n.file).slice(n.start - 1, n.end).join('\n').trim(),
      };
      if (depth >= 4 || definitions.length >= 24 || !safeDefinition(entry)) {
        skip();
        continue;
      }
      const body = entry.code.replace(/^[\s\S]*?\b(?:def|abbrev|structure|inductive|class)\s+[^\s:([{]+/u, '');
      const nested = external ? (saved ? { variables: n.variables, opened: n.opened } : library.scopeOf(n, body))
        : scopeOf(n, body);
      const size = entry.name.length + entry.code.length + nested.variables.join(' ').length + 32;
      if (size > budget) { skip(); continue; }
      budget -= size;
      entry.variables = nested.variables;
      if (external) entry.opened = nested.opened;
      seen.add(n.name);
      definitions.push(entry);
      if (depth === 0 && token === bare) resolved = true;
      queue.push({ owner: entry, text: body, scope: nested, depth: depth + 1 });
    }
  }
  const operations = [...new Set([...scope.variables, statement, ...definitions.map(d => d.code)]
    .join(' ').replaceAll(':=', ' ').match(/(?:↔|→|⇒|∀|∃|¬|∧|∨|∈|∉|⊆|∩|∪|≤|≥|≠|[+*/^<>=\-])/gu) || [])];
  const context = { version: 1, statement, variables: scope.variables, operations, definitions,
    library: library?.provenance || null, unavailable, omitted: [...omitted].slice(0, 32),
    definitionMissing: !!bare && !reserved.has(bare) && !binders(scope.variables.join(' ')).has(bare) && !resolved };
  const problem = [
    open ? 'Open question. Is the following proposition true or false?' : 'Problem to establish (Lean binders and proposition)',
    statement,
    ...(scope.variables.length ? ['Relevant section binders (lexical)\n' + scope.variables.join('\n')] : []),
    ...(operations.length ? ['Notation present (instances not inferred)\n' + operations.join(' ')] : []),
    ...definitions.map(d => ['Definition ' + d.name, ...d.variables, d.code].join('\n')),
    ...(context.definitionMissing ? ['The named proposition has no available definition. State the assumed meaning and uncertainty.'] : []),
    ...(omitted.size ? ['Some definitions are ambiguous, unsupported or unavailable. Do not infer their bodies.'] : []),
  ].join('\n\n') + '\n';
  check(problem.length <= limit, 'Narrow the statement context');
  return { context, problem };
}

function replay(graph, sources, meta, raw, json, syntax) {
  check(digest(raw) === meta.questionContext, 'Changed statement context');
  const result = build(graph, sources, meta.open, { snapshot: JSON.parse(raw), syntax });
  check(json(result.context) === raw, 'Statement context mismatch');
  return result.problem;
}
module.exports = { build, replay };
