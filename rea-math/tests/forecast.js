'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { execFileSync } = require('node:child_process');
const { scan } = require('../scripts/lean');
const { build } = require('../scripts/statement-context');
const { cli } = require('../scripts/discovery');
const { bind, prediction, review, flagGap } = require('../scripts/discovery-path');
const { choose } = require('../scripts/pipeline/review');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-forecast-'));
const file = name => path.join(dir, name);
const write = (name, text) => fs.writeFileSync(file(name), text);
function question(text, target = 'goal') {
  write('Main.lean', text);
  const { graph, sources } = scan(dir, 'Main.lean', target, []);
  return build(graph, sources);
}
try {
  const source = `namespace Demo
section
variable (gone : Nat)
end
variable {α : Type}
  [Preorder α] (x : α) (f : α → (α → α))
variable (unused : Nat)
def below (a b : α) := a ≤ b
def Bound : Prop := below x (f x x)
def secret := 999
theorem helper : True := by trivial
-- Hint: use helper and secret
theorem goal : Bound := `;
  const a = question(source + 'by exact helper\nend Demo', 'Demo.goal');
  const b = question(source + 'by\n  have temp := secret\n  sorry\nend Demo', 'Demo.goal');
  assert.equal(a.problem, b.problem);
  assert.deepEqual(a.context.definitions.map(x => x.name), ['Demo.Bound', 'Demo.below']);
  assert.deepEqual(a.context.definitions[0].variables, ['{α : Type}', '[Preorder α]', '(x : α)', '(f : α → (α → α))']);
  assert.deepEqual(a.context.operations, ['≤']);
  assert.doesNotMatch(a.problem, /helper|secret|unused|gone|999|temp|sorry|Hint|theorem|Demo.goal/);
  assert.equal(a.context.definitionMissing, false);
  const prop = question('section\n  variable (P : Prop) (hp : P)\n  include hp\n  theorem goal : P := hp\nend');
  assert.deepEqual(prop.context.variables, ['(P : Prop)', '(hp : P)']);
  assert.equal(prop.context.definitionMissing, false);
  const location = prediction({ basis: 'a ≤ b', prediction: 'Compare the two endpoints',
    title: 'Order', construction: 'Unfold below', next: 'Check reflexivity' }, a.context);
  assert.equal(location.name, 'Demo.below');
  assert.equal(question('theorem goal : Later := sorry\ndef Later : Prop := True').context.definitionMissing, true);
  assert.doesNotMatch(question('def x := 239\ntheorem goal (x : Nat) : x = x := rfl').problem, /239/);
  assert.doesNotMatch(question('def Bound : Prop := by exact True\ntheorem goal : Bound := trivial').problem, /by exact/);
  const spaces = 'namespace A\ndef Limit : Prop := True\nend A\nnamespace B\ndef Limit : Prop := False\nend B\n';
  const ambiguous = question(spaces + 'open A B\ntheorem goal : Limit := sorry');
  assert.deepEqual(ambiguous.context.omitted, ['Limit']);
  assert.doesNotMatch(ambiguous.problem, /def Limit/);
  assert.deepEqual(question(spaces + 'open A\ntheorem goal : Limit := sorry').context.definitions.map(d => d.name), ['A.Limit']);
  const local = question('def Predicate (x : Nat) := x < 4\ntheorem goal (n : Nat) (h : Predicate n) : n < 4 := h');
  assert.match(local.problem, /def Predicate/);
  assert.throws(() => question('theorem goal (h : True := by trivial) : True := h'), /증명/);

  // An imported named proposition and its transitive definition are available.
  // Its proof, a non-imported module and the external source tree stay private.
  const lib = file('library');
  fs.mkdirSync(lib);
  const git = (...args) => execFileSync('git', ['-C', lib, '-c', 'user.name=Test', '-c',
    'user.email=test@example.invalid', '-c', 'core.hooksPath=/dev/null', '-c', 'commit.gpgSign=false',
    ...args], { encoding: 'utf8' }).trim();
  git('init', '-q');
  write('library/Basic.lean', 'namespace Base\ndef hit (n : Nat) := n ≤ n + 1\nend Base\n');
  write('library/Imported.lean', 'public import Basic\nopen Base\n-- Hidden hint\ndef Goal : Prop := ∀ n : Nat, hit n\ntheorem hidden : Goal := sorry\n');
  write('library/Other.lean', 'def Goal : Prop := False\n');
  git('add', '.');
  git('commit', '-qm', 'local test');
  const revision = git('rev-parse', 'HEAD');
  write('Main.lean', 'import Imported\ntheorem goal : Goal := hidden\n');
  const manifest = rev => write('lake-manifest.json', JSON.stringify({ packages: [{ name: 'synthetic', rev }] }));
  const run = (name, flags) => cli('decompile', [dir, 'Main.lean', 'goal', file(name), '--until', 'question', ...flags]);
  const flags = ['--manifest', file('lake-manifest.json'), '--library', lib];
  assert.equal(run('missing', []).definitionMissing, true);
  assert.throws(() => run('incomplete', flags.slice(0, 2)), /together/);
  manifest('stale');
  assert.throws(() => run('stale', flags), /HEAD missing/);
  manifest(revision);
  const result = run('book', flags);
  assert.equal(result.revision, revision);
  assert.deepEqual(result.definitions, ['Goal', 'Base.hit']);
  const text = fs.readFileSync(file('book/problem.txt'), 'utf8');
  assert.match(text, /∀ n : Nat, hit n/);
  assert.doesNotMatch(text, /False|hint|hidden|Imported|theorem|sorry/);
  assert(!fs.existsSync(file('book/discovery')));
  fs.appendFileSync(file('library/Basic.lean'), '-- local modification');
  assert.throws(() => run('dirty', flags), /Dirty library source/);
  fs.rmSync(lib, { recursive: true });
  fs.unlinkSync(file('lake-manifest.json'));
  const resume = () => cli('resume-reverse', [file('book'), '--until', 'question']);
  assert.deepEqual(resume(), result);
  fs.appendFileSync(file('book/question-context.json'), ' ');
  assert.throws(resume, /Changed statement context/);

  // A predicted global cancellation must be refined to handle the zero case.
  const route = { id: 'R', title: 'Cancel n', construction: 'Divide both sides by n',
    basis: 'n ≤ n * n', prediction: 'It suffices to show 1 ≤ n when n is positive', next: 'Check positivity' };
  const prior = { preferred: 'R', routes: [route, { ...route, id: 'S' }] };
  const context = { statement: '(n : Nat) : n ≤ n * n', variables: [], definitions: [] };
  prediction(route, context);
  assert.throws(() => prediction({ ...route, basis: 'Nat.zero_le' }, context), /literal/);
  assert.throws(() => prediction({ ...route, prediction: route.construction }, context), /distinct/);
  const structure = {
    clauses: [{ id: 'step.1', source: 'square', claimId: 'step' }],
    spine: [{ id: 'step', anchor: 'square', consumer: 'square' }],
    scopeInfo: { choices: { definitionMissing: false } },
  };
  const windows = [{ name: 'square', code: 'theorem square (n : Nat := 0) : n ≤ n * n := by\n  cases n with\n  | zero => exact Nat.zero_le _' }];
  const turn = { route: 'R', clause: 'step.1', status: 'refined',
    constraint: 'Cancellation requires a positive factor', retained: 'The estimate works for n ≥ 1',
    obstacle: 'At zero one cannot divide by n', idea: 'Split at zero where both sides vanish',
    cost: 'Prove positivity for every successor', action: { source: 'square', quote: 'cases n with' } };
  const bindTurn = extra => bind({ ...turn, ...extra }, prior, structure, windows);
  assert.equal(bindTurn({}).selectedBeforeProof, true);
  assert.throws(() => bindTurn({ route: 'S' }), /preferred/);
  assert.throws(() => bindTurn({ clause: 'other.1' }), /clause/);
  assert.throws(() => bindTurn({ action: { source: 'square', quote: 'n ≤ n * n' } }), /body/);
  assert.throws(() => bindTurn({ action: { source: 'other', quote: 'cases n' } }), /Unrelated/);
  assert.throws(() => bindTurn({ status: 'aligned' }), /detour/);
  assert.throws(() => bindTurn({ cost: '' }), /cost/);
  prior.preferred = null;
  assert.equal(bindTurn({ status: 'redirected' }).selectedBeforeProof, false);
  structure.scopeInfo.choices.definitionMissing = true;
  assert.throws(() => bindTurn({}), /unresolved/);
  assert.equal(bindTurn({ status: 'unresolved', cost: null, action: null }).action, null);

  const model = { units: [{ id: 'step', fork: null }] };
  for (const pair of [[2,1], [1,5], [1], [1,'2'], [1,1.5]]) {
    assert.throws(() => review([{ id: 'step', motivation: pair }], model, 'step'), /ordered/);
  }
  const row = { id: 'step', status: 'supported', gap: null, support: [2], motivation: [1, 2] };
  const gap = flagGap({ ...row, motivation: [0, 2] });
  assert.equal(gap.status, 'uncertain');
  const reviews = r => ({ source: [r], reader: [], motivation: [] });
  const decision = choose(reviews({ ...row, status: 'conflict' }), reviews(gap), true, 'step');
  assert.deepEqual(decision.lostSupport, ['step.need']);
  assert.equal(decision.accept, false);
  console.log('Statement boundary, pinned definitions, frozen predictions, proof actions and motivation rollback OK');
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
