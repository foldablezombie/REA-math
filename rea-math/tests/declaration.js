'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { declaration, quotedValue } = require('../scripts/declaration');
const { bind } = require('../scripts/discovery-path');
const { cli } = require('../scripts/discovery');
const { prepare, input } = require('../scripts/writer');

const signature = '(n : Nat) : let m := n + 1; n < m';
const header = 'theorem ex ' + signature;
const code = header + ' := by\n  exact Nat.lt_succ_self n';
const ex = declaration(code);
assert.equal(ex.signature, signature);
assert.equal(ex.kind, 'declValSimple');
assert.equal(ex.value, 'by\n  exact Nat.lt_succ_self n');
const prior = { preferred: 'R', routes: [{ id: 'R' }] };
const structure = { clauses: [{ id: 'c', source: 'ex', claimId: 'p' }], spine: [{ id: 'p', anchor: 'ex' }],
  scopeInfo: { choices: {} } };
function action(quote, complete) {
  return bind({ route: 'R', status: 'aligned', clause: 'c', constraint: 'strict bound',
    retained: 'successor', obstacle: null, cost: null, idea: 'apply successor inequality',
    action: { source: 'ex', quote } }, prior, structure, [{ name: 'ex', code }], complete);
}
assert.equal(action('Nat.lt_succ_self n').action.name, 'ex');
for (const q of ['Nat', 'succ_self', 'lt_succ_self n', 'n < m', 'n + 1', 'm := by', 'exact Nat', 'by'])
  assert.throws(() => action(q), /actual proof/);
assert.equal(action('n < m', null).action.name, 'ex'); // Recorded legacy decision only.
const clipped = { code: code.slice(0, code.indexOf('.lt')), clipped: true };
assert(!quotedValue(clipped, 'Nat', code));
assert(!quotedValue(clipped, 'Nat.lt_succ_self n', code));

for (const s of [
  '(n : Nat := 0) : let m := n + 1; let k := m + 1; n < k',
  '(n : Nat) :\n  let m := n + 1\n  n < m',
  '(n : Nat) : let m := let k := n; k + 1; n < m',
  ': ∀ n : Nat, let m := n + 1; n < m',
  ': have h : True := trivial; True',
  ': (let n := 0; n = n)',
  ': f (a := 1) = f (a := 1)',
  ': «name := value» = «name := value»',
  ': ∀ x : Nat, match x with | 0 => True | _ => True',
]) {
  const split = declaration('@[simp] private lemma «test := case».{u} ' + s + ' := by\n  have aux := 2\n  sorry');
  assert.equal(split.signature, s);
  assert.equal(split.value, 'by\n  have aux := 2\n  sorry');
}
const equations = 'theorem reflNat : ∀ n : Nat, n = n\n  | 0 => rfl\n  | n+1 => rfl';
assert.equal(declaration(equations).kind, 'declValEqns');
assert.equal(declaration(equations.replaceAll('\n', ' ')).kind, 'declValEqns');
assert.equal(declaration('theorem t (x : ℤ) : |x| ≥ 0 := abs_nonneg x').signature, '(x : ℤ) : |x| ≥ 0');
assert.equal(declaration(equations).signature, ': ∀ n : Nat, n = n');
assert(quotedValue({ code: equations }, '0 => rfl'));
const fields = 'def pair : Prod Nat Nat where\n  fst := 2\n  snd := 3';
assert.equal(declaration(fields).kind, 'whereStructInst');
assert(quotedValue({ code: fields }, 'fst := 2'));
const suffix = 'def idNat (n : Nat) : Nat := helper n\nwhere\n  helper x := x';
assert.equal(declaration(suffix).value, 'helper n');
assert(!quotedValue({ code: suffix }, 'helper x'));
assert(!quotedValue({ code: code + '\n@[simp]' }, 'simp'));
assert(quotedValue({ code: 'theorem t (P : Prop) (h : P) : P := h' }, 'h'));
assert(!quotedValue({ code: 'theorem t : True := by\n  trace "secret := tactic"\n  trivial' }, 'secret'));
for (const invalid of [
  'theorem ex : let m := 1; m = m',
  'theorem ex (n : Nat] : True := trivial',
  'theorem ex : True :=',
  'theorem ex : let m := 1; := trivial',
  'theorem ex : let rec f (n : Nat) := n; True := trivial',
  'theorem ex : True',
]) {
  assert.throws(() => declaration(invalid), /경계/);
  assert(!quotedValue({ code: invalid }, 'trivial'));
}

// Synthetic ExtractData tree. Positions point into the original UTF-8 bytes,
// including CRLF, non-ASCII names and a nested comment before the separator.
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-decl-'));
const file = f => path.join(root, f);
const write = (f, s) => fs.writeFileSync(file(f), s);
const read = f => fs.readFileSync(file(f), 'utf8');
const run = (name, ...args) => cli('decompile', [root, 'Main.lean', 'ex', file(name), '--until', 'question', ...args]);
try {
  write('Main.lean', code);
  const result = run('first');
  assert.equal(JSON.parse(read('first/question-context.json')).statement, signature);
  assert.equal(read('first/index.txt').split('\n')[1], header);
  assert.doesNotMatch(read('first/problem.txt'), /lt_succ|exact/);
  write('Main.lean', header + ' := by\n  have secret := 37\n  sorry');
  assert.deepEqual(run('second'), result);
  assert.equal(read('first/question-context.json'), read('second/question-context.json'));
  prepare(root, 'Main.lean', 'ex', file('old'), '', { eight: true, reverse: true, release: '0.2.5', lang: 'en' });
  assert.equal(input(file('old')).meta.declarationSyntax, undefined);
  assert.equal(JSON.parse(read('old/question-context.json')).statement, '(n : Nat) : let m');
  write('Main.lean', 'theorem ex : let m := 1; m = m');
  assert.throws(() => run('bad'), /경계/);
  assert(!fs.existsSync(file('bad')));

  const source = '-- 앞말\r\ntheorem ex : let α := 1; α = α /- 🧮 /- := -/ -/ := rfl\r\n';
  write('Main.lean', source);
  let cursor = 0;
  function leaf(val, ident = false) {
    const start = source.indexOf(val, cursor);
    assert(start >= cursor);
    cursor = start + val.length;
    const pos = Buffer.byteLength(source.slice(0, start));
    const info = { original: { pos, endPos: pos + Buffer.byteLength(val) } };
    return ident ? { ident: { rawVal: val, info } } : { atom: { val, info } };
  }
  const node = (kind, ...args) => ({ node: { kind: 'Lean.Parser.Command.' + kind, args } });
  const key = leaf('theorem'), id = node('declId', leaf('ex', true));
  const sig = node('declSig', ...[':', 'let', 'α', ':=', '1', ';', 'α', '=', 'α'].map(t => leaf(t)));
  cursor = source.lastIndexOf(':=');
  const assign = leaf(':='), proof = leaf('rfl', true);
  const val = node('declValSimple', assign, proof);
  const tree = { commandASTs: [node('declaration', node('theorem', key, id, sig, val))] };
  const ast = file('Main.ast.json');
  const save = () => write('Main.ast.json', JSON.stringify(tree));
  save();
  const checked = run('checked', '--lean-ast=' + ast);
  const metadata = JSON.parse(read('checked/input.json'));
  assert.equal(metadata.leanAst.kind, 'declValSimple');
  assert.doesNotMatch(read('checked/problem.txt'), /rfl|🧮/);
  val.node.kind = 'Lean.Parser.Command.declValEqns';
  save();
  assert.throws(() => run('shape', '--lean-ast', ast), /LeanDojo/);
  val.node.kind = 'Lean.Parser.Command.declValSimple';
  assign.atom.info.original = sig.node.args[3].atom.info.original;
  save();
  assert.throws(() => run('wrong', '--lean-ast', ast), /LeanDojo/);
  fs.unlinkSync(ast);
  fs.unlinkSync(file('Main.lean'));
  const resume = () => cli('resume-reverse', [file('checked'), '--until', 'question']);
  assert.deepEqual(resume(), checked);
  metadata.leanAst.body--;
  write('checked/input.json', JSON.stringify(metadata));
  assert.throws(resume, /boundary mismatch/);
  console.log('Declaration syntax, hidden proofs, action tokens, AST offsets and offline replay OK');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
