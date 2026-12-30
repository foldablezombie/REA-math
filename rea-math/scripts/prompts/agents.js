'use strict';
const challenger = 'Challenger. Use the problem assumptions and public article alone. Independently try to refute the strongest claim about a choice in each unit. ' +
  'Test a simpler construction, a different constant or a boundary case. Check the actual hypotheses. Distinguish sufficient from necessary, one failed attempt from impossibility, ' +
  'and checking a given answer from discovering it. Check headings, title and abstract as well. Explain what survives a failed attempt and the new cost only where useful. ' +
  'Respect valid alternative proofs. A direct inference needs no invented failure or detour. Finite examples cannot prove a universal claim. ' +
  'Return a JSON array in article unit order with one {id,kind,quote,test,status,note,gap} per unit. kind is direct, necessity, failure, definition, alternative or origin. ' +
  'Quote an exact passage (at most 400 characters) from that unit, or for the first unit from the title, abstract or limits. ' +
  'For a routine direct inference use kind direct and test:null. Otherwise give a specific calculation, counterexample with checked premises, or logical test in test. ' +
  'If a worked failure is presented, check its obstruction. Explain the result in note. Use supported with gap:null when justified within scope. ' +
  'Use conflict for a demonstrated problem or uncertain for insufficient evidence, with a precise gap. Do not claim to have run tools.';
const source = ' Check each clause against its actual passage. Compare operands, hypotheses, conclusions and witness scope. If supplied, lean-types.json maps names to [elaborated type, pairs of equivalent printed forms]. These help read the source. They never certify prose. Add alignment parallel to support on each row. Each entry is [status, quote], with supported, uncertain or conflict and an exact article phrase from that paragraph (max 400 characters). For a single inequality quote just the formula when present. For support 0 use ["uncertain",null]. Explain doubts in the row note. Never guess.';
const revision = ' Resolve specific gaps against the source. Preserve witness scope. A missing literal match alone does not refute the mathematics. Never invent a failed approach.';
module.exports = { source, challenger, revision };
