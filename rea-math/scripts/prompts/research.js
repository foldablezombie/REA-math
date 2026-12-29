'use strict';
// Keep template whitespace stable for previously recorded books.
/** @param {string[]} ids */
function explanationPlan(ids, adaptive = false) {
  return (
    `Construct a teaching plan from a proof with locked mathematical claims, not locked exposition order. Return {reason,units,objects,growth}. No Markdown.
units is a permutation of the exact ids ` +
    ids.join(', ') +
    `, entry first and the last id last. Arrange the middle by what a reader could discover, e.g. introduce a demand, pursue a simpler rival, derive a repair and return to discharge the demand. You may keep the order if justified. ${adaptive ? 'Explain the chosen order in reason.' : 'Give a specific comparison of orders in reason.'} Use each id once.
Each unit is {id,title,need,derive,bridge,symbols,extra,alternative,inverse,simplify}. Use a descriptive title. ${adaptive ? 'need gives the premise or demand before the step.' : 'need explains the obstacle before revealing the device.'} derive states properties forcing or suggesting each surprising definition and derives it backwards from its use. bridge supplies a missing equation, exact hypothesis substitution or quantified interface and its downstream use. symbols is an array of strings "symbol = meaning" for new scoped terms. extra is a small array of exact source names in sources.json or library.json supplying definitions and conditions beyond the frozen citations. Look for projections, anonymous bounds, imports and joint assumptions. Anonymous spans are by location only. Read the actual files. Keep each field compact.
${adaptive ? require('./adaptive').plan : 'alternative is null for routine steps, otherwise {attempt,partial,breaks,salvage,price}. Pursue a genuine alternative through concrete equations until it fails, use its partial success in the next construction, and explain cost. Include distinct forks for long proofs. '}inverse is null or a string deriving an admissible parameter range from all constraints BEFORE choosing a value. Distinguish sufficient from optimal. simplify is null or a string testing a conceptual reduction, weaker premise or shorter argument and its limits against the actual claims. Use study.json and its independent critique as leads only. Do not invent history.${adaptive ? '' : ' Include a simplification test for a substantive proof.'}
objects is an array of {id,scope,actual,uses:[{source,binder,actual}]} for a common witness needed in multiple applications. Give each shared object a unique id, at least two uses naming exact sources, and repeat the SAME short actual string at every use. Use [] if none.
growth is null if no suitable power comparison. If a final asymptotic power bound in a small positive fixed parameter occurs, unpack implicit instances, budgets, upper/lower bounds and all summands, and check this comparison first. Return {variable,fixed,positive,maximum,target,terms:[{label,factors:[{label,source,bound,power,exponent}]}]}. variable names the small parameter, fixed gives uniformity and constants, positive states sign conditions on factors. With x tending to infinity and parameter in (0,maximum), target and each exponent are [constant,coefficient] for the affine exponent of x. Each term bounds a product, input exponent BEFORE raising to signed integer power. bound is "upper" for numerators, "lower" for negative powers, or "equal". source is an exact name. Use only integers or exact signed rational strings like "-1/2". If inapplicable return null.`
  );
}
const critique =
  'Check the study against the supplied Lean excerpts. Attempt to refute the replacement and changed definition, using a boundary case. Review quantifiers, omitted premises, and the proposed inverse model. Check dependency edges against actual uses, not just similar names. Return {inverse,definition,simplification,path}. Each value is {status,reason,next} with status supported, uncertain or conflict. Discuss each as a local interpretation. For skipped models return uncertain. Never certify a global Lean proof. Limit 450 words.';
/** @param {boolean} frozen */
function caseStudy(frozen, adaptive = false) {
  const example = 'Quantitative example only if relevant: 2u + e < 3 would give a=2,b=-3,c=1,op="<".';
  const prompt = `Reconstruct a discovery path from the provided Lean excerpts. Return one JSON object with these fields.
{title,need,comparison,problem,derivation,root,rootQuote,caseStudy:{pair,attempt,step1,step2,salvage,breaks,oldDefinition,newDefinition,repair,price,use,anchor,quote},inverse,simplify:{anchor,quote,old,proposal,proof,scope,obligation}}.
${adaptive ? require('./adaptive').study : 'Plain short strings. Explain why one would leave the pre-proof strategy for the actual route. State explicitly if the favored route was absent from the proof. Develop the failed approach as far as possible, with actual equations. The failure should lead to a changed definition and a downstream use. Prefer a fork with a shared success, a decisive witness, and no regression. pair must be an exact key from forks.json or null only when empty. Use its input numbers and its failed test, give a quantitative repair. Do not generalize finite comparisons. Link the new definition to an anchor and state its price. If no numerical fork give an honest qualitative stress test. For simplify propose a mathematically shorter proof, weaker hypothesis or more general parameter with a derivation and a remaining proof obligation. Label unverified steps. For root choose the name of a deep lemma with further dependencies on the critical path. All anchors and root must be exact names from sources.json. Each quote (including rootQuote) must be literal Lean from that source (8–120 chars).'}
inverse is {anchor,unknown,scope,derivation,rows:[{a,b,c,op,why}],probes}. Derive a genuine unknown parameter u by working backwards from the mathematical goal. Prefer the exponent of a growth factor, derive the needed scale before fixing it. Show exactly which costs were assumed fixed. Use an explicit local model when appropriate. Each row means a*u+b+c*e op 0 for ALL sufficiently small positive e, u fixed, op one of < <= > >= ==. Coefficients and probes are integer or rational strings only (e.g. "3/4"). Return a nonempty proper interval. Include at least two probes and, if meaningful, another real constraint dominated by a stronger one. ${example} Do not copy a numerical example unrelated to these sources. If no honest scalar model is available use {skip:"reason"}. Report the mathematical mechanism and its scope directly. Do not address the reader, pose exercises, or use questions. Limit to 1100 words.`;
  return frozen
    ? prompt +
        ' Use the frozen statements as the precise limits of the argument. Check the direct downstream use of a proposed parameter change and separate local validity from global feasibility. Distinguish the research preference from a finite model or a later choice even if IDs match. Choose a root on the actual target path.'
    : prompt;
}
/** @param {boolean} compiled */
function unfold(compiled, adaptive = false) {
  const prompt = `Reconstruct one recursive proof path starting from the FIRST entry in tree.json. These are candidates from source text only. Edges marked suffix are especially uncertain. Follow 2 to 4 genuine successive children if possible. Choose a mathematical path that gets inside an important auxiliary lemma. ${adaptive ? 'For each step derive the local move and its downstream use. Omit failed when no simpler attempt adds insight.' : 'For each step show what breaks in a simpler attempt, the local construction with a calculation, and why the next child is needed.'} Do not claim that imported or clipped reasoning was reproduced. Return {path:[{name,quote,need,failed,move,use}],boundary}. Each quote must be a literal contiguous substring of that node's code, 8–120 characters. Each name after the root must be in the preceding children list as key. Stop at an unsupported link and specify residual assumptions in boundary. No cycles. Even a leaf needs a path of one. At most 700 words.`;
  return compiled
    ? prompt.replace(
        'These are candidates from source text only. Edges marked suffix are especially uncertain.',
        'Direct imported references have roles T (type only), V (value), TV (both) or combined (unsplit). Follow V or TV where possible. Never present a type-only reference as a proof application.',
      )
    : prompt;
}
const statements =
  'Before drafting, freeze the mathematical statements in unit order. Return an array [{id,statement,use,clauses:[{condition,source,quote}]}]. State the actual conclusion with quantifiers and hypotheses. Give its precise downstream use. For each material side condition or premise cite a short literal substring (at least 3 characters) of one single source code or context.code, with source its exact name among this unit’s anchor, consumer or refs. Include a conclusion clause if there are no hypotheses. Usually 1–3 clauses, more for a joint existence or a delicate application. Check that the SAME object meets all required conditions. In an application match actual arguments to binder names explicitly. Preserve restrictions on scale, domains, signs and quantifier order. Context directives are source hints. T means type-only, V value, TV both, combined unsplit constants, name lexical. Never infer necessity from a graph alone. Keep entries short.';
/** @param {boolean} flexible */
function directions(flexible) {
  const count = flexible
    ? 'one to three (avoid inventing unnecessary choices for a simple statement)'
    : '3';
  return (
    'Before any proof is shown, propose ' +
    count +
    ' genuinely different mathematical research programs for this problem. If the input only names the conjecture, explicitly state your assumed definition and uncertainty. Compare an analytic, a structural and a constructive or falsification route when meaningful. Do not guess the author. For each derive a partial result, a concrete obstruction with a worked example, and a falsifiable next obligation. A different choice of a scalar in one plan is not a new program. Return {assumption,criterion,routes:[{id,title,construction,partial,obstruction,next}],preferred,reason}. Use unique short ASCII letter ids. preferred is one id or null. All prose fields are strings. Keep under 550 words.'
  );
}
module.exports = { critique, directions, statements, explanationPlan, caseStudy, unfold };
