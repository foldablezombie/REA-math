'use strict';
// These additions are confined to fresh analyses with a frozen question.
const directions = ' For each route also supply basis and prediction. For basis copy a short literal mathematical phrase (3–280 characters, or the whole short statement) from the statement, a binder or a definition. ' +
  'Starting from this phrase, work out what the hypotheses let us do. Give a checkable prediction such as a bound, invariant, useful representation or intermediate condition that would suffice. Use next to state how to test or use it. Keep conjectures conditional when a definition is missing. Do not guess the hidden proof.';

/** @param {number | undefined} syntax */
function studyFor(syntax) {
  const location = syntax
    ? 'using complete tokens from the declaration value (after :=, equation clauses or where fields)'
    : 'AFTER the top-level :=';
  return ' Also return turn:{route,clause,status,retained,constraint,obstacle,idea,cost,action}. Compare the prediction in prior.json with the first decisive mathematical use in the proof. Use preferred as route when set. Otherwise choose a prior route now and acknowledge this retrospective choice. ' +
    'Identify one exact clause id from clauses.json. Derive constraint (the local mathematical demand) before naming the device. Explain in retained which calculation or idea survives, if any. For idea show mathematically how the construction meets the demand and what it enables downstream. Distinguish sufficiency from necessity. ' +
    'Use status aligned for a direct match and set obstacle and cost to null. For refined or redirected state a precise obstruction or missing condition, work it out where possible and give the new obligation in cost. Never invent a failure. ' +
    'For action give {source,quote} with an exact declaration from that claim (anchor, consumer or clause source) and a short literal fragment from its proof or definition ' + location + ' in sources.json. No header or tactic boilerplate. ' +
    'If the named proposition is missing or the evidence is insufficient use unresolved, explain the uncertainty in obstacle and set cost and any unavailable action to null. Distinguish plausible reconstruction from history.';
}
const study = studyFor(undefined);

const critique = ' For turn check the literal starting point, the frozen prediction and the demand against the quoted proof action, cited condition and downstream use. Try to refute the supposed obstruction. Flag retrospective selection disguised as prediction, algebraic gaps, overclaiming necessity or author intent. Use uncertain for insufficient evidence.';
const exposition = ' Use the turn in study.json at its claimId. Start from its mathematical constraint, show the useful part of the initial approach, and derive the construction and its downstream use. For a genuine change work through the obstruction and new cost. Keep direct inferences short. If unresolved or disputed, explain the evidenced proof step and mark the uncertainty. Never ascribe a discovery history or mention internal records.';

/** @param {string} id */
function review(id) {
  return ' In the source row for ' + id + ' also give motivation:[need,idea], two visible paragraph numbers in this unit. Locate where the mathematical demand becomes apparent and where the construction is motivated by it, in that order. Use the same paragraph for a compact direct inference. Use 0 for each missing part. Check this against the frozen prediction and the actual use in study.json. Flag unsupported retrospective stories.';
}
module.exports = { directions, study, studyFor, critique, exposition, review };
