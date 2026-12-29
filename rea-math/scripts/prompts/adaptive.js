'use strict';
// Version 0.2.4. Keep the shared arithmetic grammar, mapping contract and
// localized instructions from the archived templates, without their quotas.
/** @param {string} text @param {string} marker */
function from(text, marker) {
  const at = text.indexOf(marker);
  if (at < 0) throw Error('Missing prompt fragment ' + marker);
  return text.slice(at);
}

/** @param {Record<string,string>} prompts */
function early(prompts) {
  const prefix = prompts.scout.slice(0, -from(prompts.scout, 'Only problem.txt').length);
  const language = from(prompts.decide, 'Write every human-readable field');
  const skip = 'If no informative comparison is available, use {"skip":"specific mathematical reason"}.';
  prompts.scout = prefix +
    'Only problem.txt is available. Derive a criterion. Return {problem,reduction,criterion,uncertainty,routes:[{id,label,construction,obstacle}],experiment,observable,reject}. ' +
    'Use one natural route for a direct inference. Omit obstacle unless real. For a genuine choice compare 2–5 constructions with distinct short ASCII ids, labels and concrete constraints. ' +
    'For one route set experiment to {skip:reason} with a mathematical reason. For a quantitative comparison give one experiment object with refs ["problem"] and the exact route labels in order. Include observable and reject only for a test. ' +
    skip + ' ' + from(prompts.scout, 'Each fork');
  prompts.decide = prefix +
    'Read only problem.txt, scout.json and observations.json. Return {preferred,reason,rival,falsifier}. preferred is a route id or null when inconclusive. Explain the inference and its scope in reason. ' +
    'Omit rival and falsifier for a single route. Only for competing routes give the strongest rival and a falsifier. A finite win is not proof. ' + language;
  prompts.hypotheses = prefix +
    'Read index.txt, src/ and prior-lock.json. Choose only informative arithmetic comparisons with genuine mathematical rivals. When appropriate return an array of one to three experiments. ' +
    skip + ' ' + from(prompts.hypotheses, 'Each fork');
  prompts.design = prefix +
    'Inspect src/, index.txt, routes.json, prior-lock.json, hypotheses.json and results.json. Return {opening,units}. ' +
    'opening is {question,criterion,choices:[{id,label,mechanism,comparison,obstacle}],selected,decision,limit,bridge,prior,anchor,consumer,quote,lab}. ' +
    'For a direct inference give one mechanism and omit comparison and obstacle. For a strategic choice compare 2–5 distinct mechanisms under one criterion and state their constraints in comparison. Include obstacle only for a genuine obstruction. Use distinct short ASCII ids and labels. ' +
    'selected is the actual id. Explain the decision, limits, next use and connection to prior predictions. Cite an exact Lean phrase from anchor and its direct user consumer. Set lab to "grid" if trials exist, otherwise "none". ' +
    from(prompts.design, 'Fill units with an array');
}

const directions = 'Read the statement alone. Return {assumption,criterion,routes:[{id,title,construction,partial,obstruction,next}],preferred,reason}. State any assumptions about missing definitions. ' +
  'Give one natural route for a direct inference, or compare two or three genuine strategies. Use unique short ASCII letter ids and distinct titles and constructions. preferred is an id or null. Give a next use or obligation. Include partial success and obstruction only when informative. Do not invent failure or attribute intentions.';

const study = 'Explain the route and its mathematical need using the locked statements. Use null for comparison without meaningful competing approaches. Omit all fields of an unused group. ' +
  'caseStudy may be null. If a failed approach teaches something, include attempt, step1, step2, salvage and breaks. If a definition changes, include oldDefinition, newDefinition, repair (why it changes), price and use. These two groups are independent. Include at least one complete group for a non-null caseStudy. Cite anchor and quote and set pair to a relevant key from forks.json or null. Use a witness key only for a worked failure and explain its numbers and scope. ' +
  'simplify may be null. Only propose a simplification if there is a mathematical reason to try it. State its proof obligation. Use exact names in sources.json and literal Lean quotes of 8–120 characters. Choose root on the actual path, including the target itself for a direct proof. ';

const plan = 'alternative is null for a routine inference or when no meaningful alternative exists. Otherwise use exactly one form. ' +
  'For a strategic comparison without a failed approach give {attempt,comparison} with the actual tradeoff. For an instructive failure give {attempt,partial,breaks,salvage,price} with the useful progress and a concrete obstruction. For a changed definition give {oldDefinition,newDefinition,reason,price} deriving the change and its cost. Never invent a failure. ';

const shape = 'Each unit has {id,before,temptation,failure,repair,derivation,after,fork}. Follow the corresponding plan alternative. Give before, repair (the direct step or chosen construction), derivation and after in every unit. Each prose field is a string of at most 4000 characters. ' +
  'For null use fork:null, temptation:"", failure:"". For comparison use temptation for the rival, fork:{comparison} and failure:"". For a definition use temptation for the old definition, repair for the new one, fork:{reason,cost} and failure:"". For a worked failure use temptation, fork:{partial,cost,revisit}, and failure. No other empty fields.';

const order = 'Count the visible fields in order. Start with before. For comparison add temptation and comparison. For a definition add temptation and reason. For a worked failure add temptation, partial and failure. Then count repair and derivation, then cost for a definition or cost and revisit for a failure, then after. Each counts once regardless of line breaks.';

const motivation = 'Read only the article. Reconstruct each inference. Accept direct reasoning without a detour. For strategic choices check the tradeoff, for a failed attempt check its partial result and obstruction, and for a changed definition check why it changed and at what cost. Flag manufactured failures and unsupported jumps.';

const revision = ' Compare article.json with the last accepted text in previous.json against the same locked clauses and computations. For EVERY source row also include regressions, an array of {clause,kind,reason}. Use the exact clause id from statements.json belonging to this row and kind premise, calculation, witness or obligation. Record newly weakened or omitted assumptions, incorrect changes to signs, bounds, arithmetic or shared objects, and previously discharged obligations reopened by this revision, even when the unit already had another gap. Explain the change with evidence. Equivalent restatements, moved paragraphs and justified corrections are allowed. Use [] when none.';

// A skipped experiment makes no claim to review.
/** @param {string[]} keys */
function critique(keys) {
  return 'Check the study against the Lean excerpts. Verify hypotheses, quantifiers and actual uses along the path. ' +
    'Where applicable, check the worked attempt or changed definition under definition, test the proposed simplification and check the inverse model. Do not require invented alternatives. ' +
    'Return exactly {' + keys.join(',') + '}. Each value is {status,reason,next} with status supported, uncertain or conflict. Never certify a global proof.';
}

module.exports = { revision, critique, early, directions, study, plan, shape, order, motivation };
