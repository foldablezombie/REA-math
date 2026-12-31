'use strict';
const assert = require('node:assert/strict');
const { search } = require('../scripts/counterexamples');
const { contrast } = require('../scripts/discovery-math');
const { separate } = require('../scripts/pipeline/design');
const { analyze, reviewed } = require('../scripts/variation');
const { compareChoices, version } = require('../scripts/release');

assert(compareChoices({release:version}));
assert(!compareChoices({release:'0.2.9-dev'}));
assert(!compareChoices({release:version,reuse:{}}));

// A retained hypothesis excludes negative inputs. Without x >= 2,
// the first failure is 1, even when 3 appears first in the supplied grid.
const graph = { nodes:[{ name:'A' }] };
const grid = { id:'remove', question:'Can we discard a lower bound?', bridge:'Integer checks', refs:['A'],
  domain:{ x:[3, 1, -1, 2, 0] }, candidates:[
    { label:'Original', values:{ y:'1/x' } }, { label:'Rival', values:{ y:'1/2' } },
  ], metrics:{}, tests:[
    { label:'Positive', lhs:'x', op:'>', rhs:'0' },
    { label:'Lower bound', lhs:'x', op:'>=', rhs:'2' },
    { label:'Upper bound', lhs:'y', op:'<=', rhs:'1/2' },
  ] };
const query = { kind:'grid', trial:'remove', candidate:1, keep:[1], drop:[2], target:3,
  bridge:'Positive integer inputs only. Division at zero stays undefined.' };
const run = (extra = {}) => search({ ...query,...extra }, [grid], graph);
const answer = run();
assert.deepEqual(answer.before,{ eligible:2, failures:0 });
assert.deepEqual(answer.after,{ eligible:3, failures:1 });
assert.equal(answer.undefined,1);
assert.deepEqual(answer.minimum.point,{ x:'1' });
assert.deepEqual(answer.minimum.comparisons,[[1,'1','>','0',true],[2,'1','>=','2',false],[3,'1','<=','1/2',false]]);
assert.deepEqual(answer.addedFailure,answer.minimum);
assert.equal(answer.addedSuccess,null);
grid.domain.x.reverse();
assert.deepEqual(run(),answer);
assert.equal(run({ candidate:2 }).minimum,null);
assert.throws(() => run({ target:1 }), /disjoint/);
assert.throws(() => run({ drop:[2,2] }), /separately|disjoint/);
assert.throws(() => run({ candidate:0 }), /candidate/);
assert.throws(() => run({ trial:'other' }), /trial/);
assert.throws(() => run({ minimum:{} }), /witness/);

// The old fork preferred the first equally discriminating point. New
// discovery witnesses minimize rational height and break ties numerically.
const trial = { ...grid, domain:{ x:['9','1/2','-1/2','0'] },
  candidates:[{label:'Input',values:{ y:'x' }},{label:'Zero',values:{ y:'0' }}],
  tests:[{ label:'Zero',lhs:'y',op:'==',rhs:'0' }] };
assert.deepEqual(contrast(trial,graph).pairs[0].witness.point,{x:'9'});
assert.deepEqual(contrast(trial,graph,true).pairs[0].witness.point,{x:'-1/2'});
assert.deepEqual(separate([trial],graph,true)[0].pairs[0].best.point,{x:'-1/2'});
const ordinary = search({...query,keep:[],drop:[],target:1},[trial],graph);
assert.deepEqual(ordinary.minimum.point,{x:'-1/2'});
assert.deepEqual(ordinary.before,ordinary.after);
assert.equal(ordinary.addedFailure,null);

// x = 1 already contradicts the target. Removing x <= 1 first adds x = 2.
const priorFailure = { ...grid, tests:[grid.tests[0],
  { label:'Small', lhs:'x', op:'<=', rhs:'1' },
  { label:'Nonpositive', lhs:'y', op:'<=', rhs:'0' }] };
const mixed = search(query,[priorFailure],graph);
assert.deepEqual(mixed.before,{eligible:1,failures:1});
assert.deepEqual(mixed.after,{eligible:3,failures:3});
assert.deepEqual(mixed.minimum.point,{x:'1'});
assert.deepEqual(mixed.minimum.violated,[]);
assert.deepEqual(mixed.addedFailure.point,{x:'2'});
assert.deepEqual(mixed.addedFailure.violated,[2]);

const turn = { clause:'step.1', route:'A', claimId:'step', action:{quote:'inv_le_inv'},
  validity:{status:'valid'}, alignment:{status:'different'} };
const removal = { scope:'hypothesis', quote:'hx : 2 ≤ x', condition:'x ≥ 2', retained:'x > 0',
  effect:'We lose the positive lower bound of two.',status:'fails',refutation:'At x = 1 the inverse is 1, greater than 1/2.' };
const proposal = { goal:'Bound the reciprocal by one half.', removal, common:null, searches:[query] };
const context = {statement:'(x : ℝ) (hx : 2 ≤ x) (hp : 0 < x) : x⁻¹ ≤ 1/2',variables:[]};
const check = extra => analyze({ ...proposal,...extra },turn,[grid],graph,context);
const good = {status:'supported'};
const bad = {status:'conflict'};
const reviews = {removal:good,searches:good};
const resolved = reviewed(check(),{},reviews);
assert.equal(resolved.status.removal,'fails');
assert.deepEqual(resolved.searches[0].result,answer);
const disputed = reviewed(check(),{}, { ...reviews, removal:bad });
assert.equal(disputed.status.removal,'unresolved');
assert.equal(disputed.removal,null);
assert.equal(disputed.searches.length,1);
const uncertain = reviewed(check(),{}, { ...reviews, searches:bad });
assert.deepEqual(uncertain.searches,[]);
assert.equal(uncertain.status.searches,'unresolved');
assert.equal(uncertain.status.removal,'fails');
assert.throws(() => check({removal:{...removal,status:'survives'}}),/argument/);
assert.throws(() => check({removal:{...removal,status:'necessary'}}),/outcome/);
assert.throws(() => check({removal:{...removal,quote:'hx : 3 ≤ x'}}),/frozen statement/);
assert.throws(() => check({removal:{...removal,scope:'every-proof'}}),/scoped/);
assert.throws(() => check({removal:null,searches:[]}),/empty/);
assert.throws(() => check({searches:Array(4).fill(query)}),/three/);
assert.throws(() => analyze(proposal,{...turn,action:null}),/cited/);
assert.equal(analyze(null,turn),null);
const {refutation,...base} = removal;
const pending = check({removal:{...base,status:'unresolved',gap:'No estimate for small inputs.'}});
assert.equal(reviewed(pending,{},reviews).status.removal,'unresolved');
console.log('Condition removal, grid minima, defined inputs, legacy forks and review isolation OK');
