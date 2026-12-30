'use strict';
// No example taken from the book crosses the two extraction prompts.
const extract = 'Semantic Auditor. Read independently. Return one JSON array, one row per location in input order. ' +
  'Each row is {id,quote,quantifiers,relations,logic,note,gap}. Copy the location id. ' +
  'For the precise assertion at that location, list quantifiers in semantic scope order, one "all" or "some" per bound variable. ' +
  'Include outer quantifiers governing the witness. A uniform positive bound followed by a witness for each pair gives ["some","all","all","some"]. ' +
  'A single shared witness gives ["some","some","all","all"]. Exclude implicit type parameters and fixed context. ' +
  'List relations (lt,le,gt,ge,eq,ne,in,subset) and logic (and,or,not,implies,iff) in reading order, including multiplicity. ' +
  'Separate hypotheses from conclusions. Preserve strictness and scope. Use [] for absent features. Explain dependencies and qualifications briefly in note. ' +
  'Set gap to null only for a clear reading. If clipped, ambiguous, implicit or inseparable from other claims, give a specific gap. Never guess or fill in a missing premise. ';
const lean = extract +
  'Use only the supplied Lean declarations and section binders. For each location copy its exact quote. Read the surrounding declaration for scope, ' +
  'but list relations and connectives only for the quoted fragment. A proof action alone may be insufficient to identify an assertion.';
const article = extract +
  'Use only the visible exposition. locations.json gives the unit and one-based paragraph for each id. ' +
  'For quote copy a contiguous mathematical phrase of at most 400 characters from that paragraph, with enough context to identify the assertion. ' +
  'Read nearby prose for scope. If paragraph is zero use quote:null, empty arrays and a gap. If several locations share a paragraph and the correspondence is unclear, say so.';
const challenger = 'Challenger. Use the problem assumptions and public article alone. Independently try to refute the strongest claim about a choice in each unit. ' +
  'Test a simpler construction, a different constant or a boundary case. Check the actual hypotheses. Distinguish sufficient from necessary, one failed attempt from impossibility, ' +
  'and checking a given answer from discovering it. Check headings, title and abstract as well. Explain what survives a failed attempt and the new cost only where useful. ' +
  'Respect valid alternative proofs. A direct inference needs no invented failure or detour. Finite examples cannot prove a universal claim. ' +
  'Return a JSON array in article unit order with one {id,kind,quote,test,status,note,gap} per unit. kind is direct, necessity, failure, definition, alternative or origin. ' +
  'Quote an exact passage (at most 400 characters) from that unit, or for the first unit from the title, abstract or limits. ' +
  'For a routine direct inference use kind direct and test:null. Otherwise give a specific calculation, counterexample with checked premises, or logical test in test. ' +
  'If a worked failure is presented, check its obstruction. Explain the result in note. Use supported with gap:null when justified within scope. ' +
  'Use conflict for a demonstrated problem or uncertain for insufficient evidence, with a precise gap. Do not claim to have run tools.';
const revision = ' Treat independent findings as objections to check against the mathematics. A difference in extracted structure is a warning, never a proof of error. ' +
  'Preserve the scope of witnesses. Qualify claims of necessity or discovery, keep valid alternatives and never invent a failed approach to satisfy a reviewer.';
module.exports = { lean, article, challenger, revision };
