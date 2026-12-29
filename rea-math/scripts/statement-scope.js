'use strict';
const identifier = /[\p{L}℘_][\p{L}\p{M}\p{N}℘_'!?]*(?:\.[\p{L}℘_][\p{L}\p{M}\p{N}℘_'!?]*)*/gu;
const terms = text => text.match(identifier) || [];
const forbidden = /\b(?:by|proof|theorem|lemma|example|axiom|opaque|instance|sorry|admit|unsafe|macro|syntax|elab|run_cmd|termination_by|decreasing_by)\b|#|«|»/u;

function binders(text) {
  const names = new Set();
  for (const [, group] of text.matchAll(/(?:[({[⦃∀∃]|(?:fun|let)\s+)\s*([\p{L}\p{M}\p{N}_'!? ]+?)\s*(?::|,|↦|=>)/gu))
    for (const name of terms(group)) names.add(name);
  return names;
}

// Build one view of command lines per file. Exclude all declaration bodies,
// including tactics which happen to start with "open" or "include".
function scopeLines(lines, nodes) {
  const result = lines.slice();
  for (const n of nodes) result.fill('', n.start - 1, n.end);
  return result;
}
function groups(text) {
  const result = [], end = { '(': ')', '[': ']', '{': '}', '⦃': '⦄' };
  const stack = [];
  let start;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (end[c]) {
      if (!stack.length) start = i;
      stack.push(end[c]);
    } else if (')]}⦄'.includes(c)) {
      if (stack.pop() !== c) return [];
      if (!stack.length) result.push(text.slice(start, i + 1));
    }
  }
  return stack.length ? [] : result;
}
function activeScope(lines, start, statement) {
  const stack = [[]];
  for (let i = 0; i < start - 1; i++) {
    let line = lines[i].trim();
    if (/^(?:(?:noncomputable )?section|namespace)\b/.test(line)) stack.push([]);
    if (/^end\b/.test(line) && stack.length > 1) stack.pop();
    if (/^variable\b/.test(line)) {
      while (i + 1 < start - 1 && /^\s+\S/.test(lines[i + 1]) &&
             !/^\s*(?:include|omit|variable|open|section|namespace|end)\b/.test(lines[i + 1]))
        line += ' ' + lines[++i].trim();
    }
    if (/^(?:variable|include|omit|open)\s/.test(line) && !forbidden.test(line)) stack.at(-1).push(line);
  }
  const locals = binders(statement);
  const used = new Set(terms(statement).map(s => s.split('.')[0]).filter(n => !locals.has(n)));
  const variables = [], opened = [], included = new Set();
  for (const line of stack.flat()) {
    if (line.startsWith('open ')) {
      if (!/\b(?:in|scoped|hiding|renaming)\b/.test(line)) opened.push(...terms(line.slice(5)));
    } else if (/^(include|omit) /.test(line)) {
      for (const name of terms(line).slice(1)) {
        if (line.startsWith('include')) included.add(name);
        else included.delete(name);
      }
    } else {
      for (const group of groups(line)) {
        if (group.includes(':=')) continue;
        const names = terms(group.slice(1, -1).split(':')[0]);
        if (group.startsWith('[') && !group.includes(':')) names.length = 0;
        variables.push({ group, names });
      }
    }
  }
  for (const name of included) if (!locals.has(name)) used.add(name);
  const keep = new Set();
  let changed;
  do {
    changed = false;
    for (const v of variables) {
      if (keep.has(v)) continue;
      const wanted = v.names.some(n => used.has(n) && !locals.has(n));
      const type = v.group.slice(1, -1).split(':').at(-1);
      const instance = v.group.startsWith('[') && terms(type).slice(1).some(n => used.has(n));
      if (!wanted && !instance) continue;
      keep.add(v);
      for (const n of terms(type)) if (!locals.has(n)) used.add(n);
      changed = true;
    }
  } while (changed);
  return { opened, variables: variables.filter(v => keep.has(v)).map(v => v.group) };
}

module.exports = { activeScope, scopeLines, binders, terms, forbidden };
