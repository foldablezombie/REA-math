'use strict';
// LeanDojo's CommandTheoremNode separates declId, declSig and declVal.
// This offline reader recognizes a subset of those shapes without loading Lean.
// Offsets are UTF-16 indices into the masked declaration, never file byte offsets.
const { mask } = require('./lean');
const identifier = /(?:«[^»]*»|[\p{L}℘_][\p{L}\p{M}\p{N}℘_'!?₀-₉]*)/u.source;
const lexeme = new RegExp(identifier + '(?:\\.' + identifier + ')*|[0-9]+(?:\\.[0-9]+)?|:=|=>|<;>|\\S', 'gu');
const pairs = new Map([['(', ')'], ['[', ']'], ['{', '}'], ['⦃', '⦄'], ['⟨', '⟩']]);
const closing = new Set(pairs.values());
const local = new Set(['let', 'letI', 'let_fun', 'have', 'haveI']);
const suffix = new Set(['where', 'termination_by', 'decreasing_by', 'partial_fixpoint', 'coinductive_fixpoint']);
const norm = s => s.replace(/\s+/g, ' ').trim();
const boundaryError = () => new Error('Lean 명제와 증명 경계가 불분명합니다. 선언의 바인더, let 본문과 증명 구문을 확인하세요.');

// Fold balanced groups into single children. A named argument, a default
// binder or a structure literal can contain its own assignments.
function children(code) {
  const out = [], stack = [];
  for (const { 0: text, index: start } of code.matchAll(lexeme)) {
    if (!stack.length) out.push({ text, start, end: start + text.length });
    if (pairs.has(text)) stack.push(pairs.get(text));
    else if (closing.has(text)) {
      if (stack.pop() !== text) throw boundaryError();
      if (!stack.length) out.at(-1).end = start + text.length;
    }
  }
  if (stack.length) throw boundaryError();
  return out;
}

function equationAt(parts, i) {
  // Stop at the next bar (including the closing bar of an absolute value).
  for (let j = i + 1; j < parts.length; j++) {
    if (parts[j].text === '=>') return j > i + 1 && j + 1 < parts.length;
    if (['|', ':='].includes(parts[j].text)) break;
  }
  return false;
}

function declaration(source) {
  const code = mask(source);
  const parts = children(code);
  const head = parts.findIndex(t => /^(theorem|lemma|def|abbrev|opaque|instance)$/.test(t.text));
  if (head < 0 || !parts[head + 1]) throw boundaryError();
  let i = head + 2;
  if (parts[i]?.text === '.' && parts[i + 1]?.text === '{') i += 2; // .{u, v}
  const start = parts[i - 1].end;
  const theorem = ['theorem', 'lemma'].includes(parts[head].text);
  let type = !theorem, pending = 0, continuation = false, match = false;
  for (; i < parts.length; i++) {
    const { text, start: at } = parts[i];
    const next = parts[i + 1];
    const newline = code.slice(parts[i - 1].end, at).includes('\n');
    if (text === ':' && !type) { type = true; continue; }
    if (local.has(text)) {
      if (next?.text === 'rec' || !type) throw boundaryError();
      pending++;
      continue;
    }
    if (text === ':=' && pending) {
      pending--;
      continuation = true;
      continue;
    }
    if (text === 'match') match = true;
    if (text === 'by' || text === 'sorry' || text === 'admit') throw boundaryError();
    if (text === '|' && pending) throw boundaryError();
    // A bar inside a match or an absolute value is not an equation clause.
    const equation = text === '|' && !match && parts[i - 1].text !== ':' && equationAt(parts, i);
    if (text !== ':=' && text !== 'where' && !equation) {
      if (continuation && (text === ';' || newline) && parts[i - 1].text !== ':=') continuation = false;
      continue;
    }
    if (!type || pending || continuation || !next || [':', ';', ':='].includes(parts[i - 1].text)) throw boundaryError();
    const kind = equation ? 'declValEqns' : text === 'where' ? 'whereStructInst' : 'declValSimple';
    const body = equation ? at : next.start;
    const tail = parts.find((t, j) => j > i && (suffix.has(t.text) ||
      (t.text === '@' && parts[j + 1]?.text === '[' && code.slice(parts[j - 1].end, t.start).includes('\n'))));
    const end = tail?.start ?? code.length;
    if (body >= end) throw boundaryError();
    return { kind, code, keyword: parts[head].start, start, separator: at, body, end,
      header: norm(code.slice(0, at)), signature: code.slice(start, at).trim(),
      value: code.slice(body, end).trim() };
  }
  throw boundaryError();
}

function targetDeclaration(graph, sources) {
  const n = graph.nodes.find(n => n.name === graph.target);
  const code = sources[n.file].split(/\r\n?|\n/).slice(n.start - 1, n.end).join('\n');
  return declaration(code);
}

// Compare the displayed prefix with the complete declaration. Clipping must
// never turn a prefix of a qualified name into a complete proof token.
function quotedValue(window, quote, full = window.code) {
  if (!full.startsWith(window.code) || !norm(window.code).includes(quote)) return false;
  let parsed, visible;
  try {
    parsed = declaration(full);
    visible = window.clipped ? mask(window.code).length : parsed.code.length;
  } catch { return false; }
  const { code, body, value } = parsed;
  if (quote.length < 3 && quote !== norm(value)) return false;
  if (window.clipped && full === window.code) return false;
  const tokens = [...code.matchAll(lexeme)];
  const ends = new Set(tokens.map(t => t.index + t[0].length));
  const pattern = new RegExp(quote.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), 'uy');
  for (const token of tokens) {
    if (token.index < body || token.index >= visible) continue;
    pattern.lastIndex = token.index;
    if (pattern.test(code) && ends.has(pattern.lastIndex) &&
        pattern.lastIndex <= Math.min(visible, body + value.length)) return true;
  }
  return false;
}
module.exports = { declaration, targetDeclaration, quotedValue };
