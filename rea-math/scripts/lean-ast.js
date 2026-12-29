'use strict';
// Optional cross-check against an existing LeanDojo ExtractData .ast.json.
// https://github.com/lean-dojo/LeanDojo/blob/main/src/lean_dojo/data_extraction/ast.py
// Only original syntax leaves carry trustworthy source coordinates. Do not
// execute Lean, import tactics, or copy comments and unrelated commands.
const fs = require('node:fs');
const path = require('node:path');
const { digest } = require('./lean');
const { check } = require('./arithmetic');
const command = 'Lean.Parser.Command.';

function* walk(roots) {
  const stack = [...roots].reverse();
  while (stack.length) {
    const item = stack.pop();
    yield item;
    const args = item?.node?.args;
    if (Array.isArray(args)) for (let i = args.length - 1; i >= 0; i--) stack.push(args[i]);
  }
}

function verify(snapshot, parsed, original) {
  const { kind, keyword, separator, body, value } = parsed;
  check(snapshot?.source === original && /^[a-f0-9]{64}$/.test(snapshot.trace) &&
    snapshot.kind === kind && snapshot.keyword === keyword && snapshot.separator === separator &&
    snapshot.body === body && snapshot.end === body + value.length, 'LeanDojo declaration boundary mismatch');
}

function inspect(file, root, goal, original, parsed) {
  const raw = fs.readFileSync(path.join(root, goal.file), 'utf8');
  check(digest(raw) === original, 'Changed Lean source during AST check');
  const trace = fs.readFileSync(file, 'utf8');
  const { commandASTs } = JSON.parse(trace);
  check(Array.isArray(commandASTs), 'Expected LeanDojo commandASTs');
  const bytes = Buffer.from(raw);
  const lines = raw.split(/(?<=\n)/);
  const base = Buffer.byteLength(lines.slice(0, goal.start - 1).join(''));
  const limit = base + Buffer.byteLength(lines.slice(goal.start - 1, goal.end).join(''));
  // Lean positions are UTF-8 bytes. Masking preserves Unicode scalar counts
  // but replaces even a supplementary character in a comment with one space.
  const masked = Array.from(parsed.code);
  const offset = pos => {
    const prefix = bytes.toString('utf8', base, pos).replace(/\r\n?/g, '\n');
    return masked.slice(0, Array.from(prefix).length).join('').length;
  };
  function span(tree) {
    let first, last;
    for (const item of walk([tree])) {
      const leaf = item?.atom || item?.ident;
      if (!leaf) continue;
      const { pos, endPos } = leaf.info?.original || {};
      check(Number.isSafeInteger(pos) && Number.isSafeInteger(endPos) && pos >= (last ?? base) &&
        endPos > pos && endPos <= limit &&
        bytes.toString('utf8', pos, endPos) === (leaf.rawVal ?? leaf.val), 'Stale LeanDojo source token');
      first ??= pos;
      last = endPos;
    }
    check(first !== undefined, 'Missing LeanDojo source range');
    return [offset(first), offset(last)];
  }

  let found;
  for (const item of walk(commandASTs)) {
    const args = item?.node?.args;
    if (!Array.isArray(args) || args[0]?.atom?.val !== goal.kind) continue;
    const pos = args[0].atom.info?.original?.pos;
    if (!Number.isSafeInteger(pos) || pos < base || pos >= limit || offset(pos) !== parsed.keyword) continue;
    const [key, id, sig, val] = args;
    check(!found && id?.node?.kind === command + 'declId' && sig?.node?.kind === command + 'declSig' &&
      val?.node?.kind === command + parsed.kind, 'Unexpected LeanDojo declaration shape');
    const proof = parsed.kind === 'declValEqns' ? val : val.node.args[1];
    const [begin, end] = span(sig);
    const [body, tail] = span(proof);
    check(span(id)[1] === parsed.start && parsed.code.slice(begin, end) === parsed.signature,
      'LeanDojo declaration signature mismatch');
    found = { trace: digest(trace), source: original, kind: parsed.kind, keyword: span(key)[0],
      separator: span(val)[0], body, end: tail };
  }
  check(found, 'Target declaration missing from LeanDojo AST');
  verify(found, parsed, original);
  return found;
}
module.exports = { inspect, verify };
