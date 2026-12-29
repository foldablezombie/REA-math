'use strict';
// joint-v1. Leave the earlier prompt builders intact for archived books.
const origin = ' Working backwards from a supplied answer can characterize or verify it. Claim independent discovery only if the argument derives the candidate without assuming it. A plausible route does not establish author intent.';
const choices = ' Start each key choice with the mathematical constraint that suggests it. Explain why the move helps and what it enables next. Keep routine steps direct. Compare a simpler route only where its limits clarify the choice. Describe failure only with a specific deduction, contradiction or checked witness showing exactly what breaks. Omit unsupported attempts.';
const plan = choices + origin +
  ' For a worked failure only, add failureClause to the unit alongside alternative. Give the exact id of the locked clause in statements.json whose requirement the attempt cannot meet. Derive the obstruction in breaks. Without this evidence use a useful comparison or null.';
const write = choices + origin +
  ' Apply this distinction to the title, abstract, overview, headings and body. For planned failures show the obstruction against failureClause without printing internal ids.';
const source = origin +
  ' Check all headings and the overview as well as the argument. For each claimed failure verify the obstruction against its cited premise and calculation or witness. Flag unsupported failures and discovery claims in the affected row. Assign global title or abstract issues to the first unit.';
const final = origin +
  ' Check the title, abstract and section headings too. Flag unsupported discovery claims, unexplained key choices and invented failures. A direct step needs no alternative.';

/** @param {string[]} ids */
function reader(ids) {
  return require('./article').prompts.reader +
    ' Also judge motivation separately. Check why the constraints suggest each key move and what it achieves. A direct inference needs no detour. Check comparisons only where useful. Require a demonstrated obstruction for a failure.' +
    origin + ' Include headings in this check. Assign global title or abstract issues to the first unit. Do not count headings as paragraphs.' +
    ' Return one JSON object {reader, motivation}. Both values are arrays of {id,status,note,gap}, each in this exact order: ' + ids.join(', ') +
    '. Use separate judgments for logical support (reader) and explanation of choices (motivation). Keep each note under 55 words. Use supported with gap:null, or uncertain or conflict with a precise gap.' +
    ' Each motivation row must also include origin: "direct" for a direct inference, "retrospective" for an explanation using a known result, "derived" for a candidate independently derived, or "overclaim" for unsupported discovery or historical attribution. For overclaim use uncertain or conflict.';
}

module.exports = { origin, choices, plan, write, source, final, reader };
