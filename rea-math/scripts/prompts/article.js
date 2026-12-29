'use strict';
// Persisted prompts participate in byte-for-byte offline replay.
const shape = `Each unit has {id,before,temptation,failure,repair,derivation,after,fork}. Order of visible prose is before, then (if a real choice) temptation, fork.partial, failure, then repair, derivation, then (if a choice) fork.cost and fork.revisit, then after. All text fields are strings, each <=4000 characters. fork is {partial,cost,revisit} for a real strategic decision. For a routine inference set fork:null, temptation:"", failure:"". No empty fields otherwise. Use separate paragraphs within derivation via \\n\\n when useful.`;
const guidance = (adaptive = false) => `Write a connected mathematical paper for a mathematician new to this proof. Reconstruct a plausible discovery, never attribution or history. Treat the locked mathematical claims as constraints. Derive a nontrivial equivalence from each new error definition and explain its link to the transform or estimate where applicable. Do not rely on the overview for a missing prerequisite. Introduce shared notation once. Use the teaching order and agenda in plan.json, not raw code order. Before each surprising definition derive its properties from a downstream need, ${adaptive ? 'use a simpler model only when helpful,' : 'start with a simpler model,'} recover the formula (including normalizations, indices, exceptional cases), and show what it buys. ${adaptive ? 'Use only relevant alternatives. Compare candidates, recover partial progress from real failures and explain the reason and cost of a definition change when applicable.' : 'At real forks work a rival through partial success and failure, use the obstruction in the correction, and return to its price.'} Derive parameter ranges backwards BEFORE selecting constants. Show what is merely sufficient. Test a conceptual simplification if justified. Incorporate only supported parts of the study, label illustrative trials and limitations, never silently replace the actual argument by an unverified shortcut.
State every key invoked theorem as a reusable implication with quantifiers and hypotheses, then show exactly how each is met and what remains. For hidden functions reconstruct defining sums, weighted counts before cancellation and special cases. For joint estimates identify the shared object, all compatibility conditions and both uses. When updating a structure name the changed fields and recheck affected inequalities separately. For scale comparisons unpack implicit instances and directions. Show exponent algebra, fixed constants, positivity before division, uniformity and slack using the supplied arithmetic checks. End with a concise rigorous assembly of the result and scope, distinguishing imported results from steps actually explained. Ensure the mathematical spine can be read without source panels. Avoid bare labels such as "the supplied estimate", Lean names, invented dialogue and editorial notes. Keep symbols consistent across units. Adapt length to need. For a substantial proof allow 250–500 words for delicate units, shorter simple links. Limitations belong in limits, essential explanations in the text. No exercises. `;
const brief = `Return {title,abstract,overview:{result,method,steps:[{id,title,detail}]},units,limits}. Give overview result <=320 characters, method <=480 characters. Use 1–4 overview steps in order with exact ids, title <=100 and detail <=300 characters. `;
const prompts = {
  source: `Audit each article unit, overview and abstract against the exact mathematical statements, sources, library declarations and trials. Check quantifier order, typed witnesses and binder substitutions, weighted sums, monotonicity of updated fields, inequality directions, endpoint cases, hidden instance bounds, constants and proposed simplifications. Check the transcription of calculated exponents, not only their arithmetic. State the first unresolved premise or conflict. Scope is exposition, not kernel verification.`,
  reader: `You have only the article. Reconstruct each unit's decisive inference and state it briefly with its supporting paragraph number(s). Check definitions at use, ranges, what each invoked result assumes and gives, and whether the reader can reproduce the central computation. Accept clearly stated imported theorems as premises without reproving them. Flag any missing premise or object blocking reconstruction.`,
  motivation: `Read only the article. Assess whether a mathematician could anticipate the next idea from what has been developed. For each strategic choice identify which concrete failure or constraint led to the device, the useful part of an alternative, how a parameter could be chosen and the price. Flag unexplained jumps to magic choices, forced failures, circular motivation or an unmotivated definition. Do not demand a detour for a routine inference.`,
};

/** @param {string[]} ids */
function reconstruction(ids, adaptive = false) {
  const order = ' Write all ids in this order: ' + ids.join(', ') + '. ';
  return guidance(adaptive) + brief + order + (adaptive ? require('./adaptive').shape : shape);
}
/** @param {keyof typeof prompts} k @param {string[]} ids @param {string} counts */
function review(k, ids, counts, adaptive = false, compare = false) {
  const prompt =
    (adaptive && k === 'motivation' ? require('./adaptive').motivation : prompts[k]) +
    ` Return an array of {id,status,note,gap} in exactly this order: ` +
    ids.join(', ') +
    `. status is supported, uncertain or conflict. Use a concise concrete note under 65 words. For supported set gap:null. Otherwise give the blocked inference and minimum missing information in gap. No other rows.`;
  const more =
    k === 'source'
      ? ' Clause counts by id are ' +
        counts +
        `. Also supply a support array on EACH row. For each clause of this id in statements.json order give the 1-based paragraph number containing the reasoning or 0 for missing. ${adaptive ? require('./adaptive').order : 'Count visible fields (before, if fork: temptation, partial, failure, then repair, derivation, if fork: cost, revisit, then after), each as ONE paragraph regardless of line breaks.'} Use one integer per clause. Do not count headings.`
      : '';
  return prompt + more + (compare && k === 'source' ? require('./adaptive').revision : '');
}
/** @param {string[]} subset */
function rewrite(subset, adaptive = false) {
  return (
    guidance(adaptive) +
    `Revise only the identified units IN PLACE. Return [{id,decision,unit}] in this order: ` +
    subset.join(', ') +
    `. decision gives the mathematical fix or states the unresolved limitation. Address all issues for each id. Use the actual sources, never the review as authority. Keep the original claims, verified qualifications, meaningful alternatives, downstream notation and joints between paragraphs. Derive missing information at its first use. If a premise has no evidence explicitly mark the limit. No addenda. ` +
    (adaptive ? 'Keep evidence for each previously supported clause, including clauses in disputed units. ' + require('./adaptive').shape : shape)
  );
}
/** @param {string[]} ids */
function finalReading(ids) {
  return (
    `Independently read this final text as a mathematician, without source evidence, notes or previous judgments. For each unit reconstruct the key inference or derivation and its motivation. Cite the supporting paragraph numbers in note. Flag actual missing steps, counterexamples, unsupported parameter choices or inconsistent scopes. Accept explicitly identified input theorems on their stated terms. Return [{id,status,note,gap}] ordered as ` +
    ids.join(', ') +
    `. Use supported with gap:null, uncertain or conflict with a precise gap. Limit 70 words per id.`
  );
}
module.exports = { prompts, reconstruction, review, rewrite, finalReading };
