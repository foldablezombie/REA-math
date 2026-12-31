# REA-math 0.2.10-dev · From mathematical constraints to a readable proof

## Generate and check

```sh
node rea-math/scripts/cli.js decompile PROJECT Main.lean Theorem.name BOOK --provider codex
node rea-math/scripts/cli.js audit-reverse BOOK
```

The default output is one English publication. It makes zero translation requests. Changing the interface language or setting `REA_LANG` does not opt into additional languages for `decompile`. For an explicit request, append `--lang ko`, `--lang ja`, `--lang zh` or `--lang all`. A selected translation is produced after the final English review. The original and translated editions share the same review history.

```sh
node rea-math/scripts/cli.js localize BOOK NEW_BOOK --provider codex --lang ko
node rea-math/scripts/cli.js localize NEXT_BOOK NEW_TRANSLATION --provider codex --lang ko --translation-cache NEW_BOOK
```

The first command audits the existing book and publishes into a new directory. Both commands reuse previously recorded analysis. The optional cache must be an audited 0.2.3, 0.2.4 or 0.2.5 multilingual book based on the same source graph. Reuse requires an exact match on an English passage. Token checks run even on reused material. Each translation file records reused passage indices and the parent digest. The separate file `translations/<language>.check.json` links the passages to the English units and flags possible changes to quantifiers, common witnesses, disjunctions and relations. These are heuristic checks, without additional calls. Formula placeholder checks cannot establish semantic equivalence. Verify qualifications and the scope of quantifiers in a translated text before relying on it.

## From the initial prediction to the proof

New analyses use the same declaration boundaries for the blind question and the later proof action. Local assignments in the proposition stay in the question. A proof action must quote complete tokens visible in a declaration value. A header, a fragment of a qualified name and an unseen continuation of a clipped excerpt cannot support a move.

Optionally add `--lean-ast Main.ast.json` to the first command for a target declared in `Main.lean`. This checks the target against the original UTF-8 positions in a precomputed [LeanDojo command tree](https://github.com/lean-dojo/LeanDojo/blob/main/src/lean_dojo/data_extraction/ast.py#L1070-L1107). The offline reader handles a subset of Lean syntax. It stops on a detected ambiguity or a conflicting trace. The book saves the trace and source hashes and the matched positions in `input.json`. Replay checks these positions against the saved source without loading Lean or the trace. Earlier books without `declarationSyntax` retain their recorded extraction and citation rules.

```sh
node rea-math/scripts/cli.js decompile PROJECT Main.lean Theorem.name BOOK --until question \
  --manifest lake-manifest.json --library LIBRARY_CHECKOUT
node rea-math/scripts/cli.js resume-reverse BOOK --provider codex --until directions
node rea-math/scripts/cli.js resume-reverse BOOK --provider codex --until study
node rea-math/scripts/cli.js resume-reverse BOOK --provider codex
```

The first command makes no provider calls. Omit both library flags for a project-only question. This optional pair is independent of the post-proof export archive. The importer checks the pinned local Git checkout and follows imports, then searches only names from the statement, relevant binders and definition bodies. It limits expansion to four levels, 24 definitions and a 32,000 character question. Ambiguous or proof-bearing definitions may be omitted. The notation list is lexical. It cannot identify all overloads, implicit arguments or typeclass instances. The book keeps the selected excerpts, file digests and revision in `question-context.json`. An offline audit replays local extraction and checks the saved external snapshot and its digest. It cannot authenticate upstream sources.

In a fresh 0.2.5 analysis the first session sees only `problem.txt`. Each route quotes a mathematical starting point in `basis` and gives a testable `prediction`. The separate scout and decision retain their own route IDs. Once the proof is visible, `discovery/lesson.json` compares the preferred initial route with one decisive use. If no route was selected, the comparison is explicitly retrospective. A direct match needs no failed approach. A refinement or redirection must explain the obstacle, useful progress and new obligation. An unavailable named proposition or insufficient evidence leaves the comparison unresolved.

`discovery-path.json` binds the original prediction to the locked clause, an excerpt from an applicable declaration body, the downstream use and the selected article. The source reviewer locates the mathematical demand and the motivation for the construction in visible paragraph order. A direct inference can occupy one paragraph. A missing link stays open and a revision that loses either link is rejected. Independent article readers receive none of these records. The links and literal quotations are checked mechanically. The interpretation is a plausible reconstruction subject to review. It cannot establish the author's intentions.

The controlled `rebuild-reverse` workflow preserves its original 0.2.1 blind material without adding retrospective predictions. Start a fresh analysis to use the new protocol.

### Two judgments on one prediction

Fresh 0.2.9-dev analyses keep the frozen route and the original statement-only boundary. In `discovery/lesson.json`, `turn.validity` examines the prediction at its stated scope. A valid local prediction can still leave the full theorem open. `turn.alignment` compares the route with one decisive step of the Lean proof.

| Judgment | Values | Evidence |
| --- | --- | --- |
| `validity.status` | `valid`, `invalid`, `unresolved` | Respectively `argument`, `refutation` or `gap`. A finite success cannot establish a general result. |
| `alignment.status` | `aligned`, `refined`, `different`, `unresolved` | `reason` and a linked proof-body excerpt in `turn.action`. Only an unresolved comparison permits a missing excerpt. |

For example, numbering positions within each group of equal increasing rank can separate them without computing a longest decreasing subsequence. A different route may solve the same problem. Derive the shared requirement, then compare the constructions only where helpful. Reserve an obstruction for a demonstrable failure and a cost for a real extra obligation.

One critique request returns a separate review for each judgment. `--until study` and `discovery-path.json` expose the resulting `assessment`. A supported refutation yields `invalid`. An uncertain or conflicting review leaves only that judgment unresolved. Every unresolved judgment has a discovery entry in `open.json` with its `axis`. A missing named proposition keeps both open. The summary, `report.html` and `PROOF.md` display the reviewed outcomes. These are model judgments. They do not confer kernel verification. Books through 0.2.8 retain the single `turn.status` and its original replay rules.

### Testing a choice

In fresh 0.2.10-dev analyses, start with what the next step needs. For instance, the counting argument in Erdős–Szekeres needs distinct pairs of attainable endpoint lengths. Once the first coordinate separates two positions, the second has no further work to do for that pair. This suggests grouping by the longest increasing length. Equal ranks force a decrease, so the ordinal in that group is itself an attainable decreasing length. The source instead uses a longest decreasing length, which also grows across every fall. The stronger property is useful, but the grouping argument shows why counting can proceed without it.

The optional `variation` in the post-proof study refers to the frozen route, clause and claim. Direct inferences can use `null`. One critique request reviews the applicable parts individually. `--until study` and `discovery-path.json` expose the reviewed version. The original, unfiltered proposal and the computed samples remain in `discovery/lesson.json`.

| Part | Evidence and limits |
| --- | --- |
| `removal` | Drop one requirement of the method or quote a hypothesis from the frozen statement or binders. Record what stays fixed and what happens to the source step. Derive the same goal (`survives`), refute it under the remaining assumptions (`fails`), or identify a gap (`unresolved`). A blocked step alone leaves the question open. |
| `common` | Name obligations in `needs` and justify the relevant subset separately in `lean` and `forecast`. The program derives `shared`, `leanOnly` and `forecastOnly` by key. The bridge explains why the shared obligations suffice. Display this comparison only for a reviewed valid forecast, a different or refined route and a supported comparison. Keys, derivations and their interpretation require mathematical review. |
| `searches` | Up to three finite tests. The model supplies only the query and its mathematical interpretation. The program computes witnesses and counts. A disputed interpretation is withheld from the exposition. |

Each search uses disjoint `keep`, `drop` and `target` tests. Count target failures among defined inputs meeting all retained and dropped conditions, then among those meeting just the retained conditions. With `drop:[]` this is a single search. The first failure after removal may predate the change. `addedFailure` and `addedSuccess` identify the first newly admitted inputs of each kind. Missing witnesses give no universal guarantee.

- `grid` selects a recorded trial id and one-based candidate and test numbers. Order the declared grid by the sum of absolute reduced numerators and positive denominators, then lexicographically by numeric values in domain key order. Skip and count undefined inputs. The same order selects the first distinguishing witness for each pair of competing rules in new discovery contrasts.
- `order` tests every permutation of ranks for lengths 1 through `limit` (at most 8), shortest first and then lexicographically. Select increasing and decreasing endpoint rules from longest length, consecutive run or eligible predecessor count plus one. The second label may also count occurrences of the first label. Test increasing or decreasing extension, attainability and pair separation. The model covers distinct terms and order-dependent labels only. Positions are one-based.

For example, with consecutive lengths, keep attainability, drop the two extension conditions and test pair separation. All triples pass. On `1,3,2,4` positions 2 and 4 both receive `(2,1)`. This refutes the shortcut within the stated model. The result says nothing against the grouping proof.

## How an explanation is built

1. Explore one or more strategies from the statement before showing the proof. Lock the proposed models, run informative finite tests when available, and match a provisional design to actual proof anchors and consumers.
2. Collect local declarations and context. Give priority to definitions, abbreviations, structures, classes and instances on the selected paths. Keep the original direct references and freeze claims, downstream uses and literal citations in `discovery/spine-lock.json`.
3. Explain direct steps immediately. Compare real choices under the same criterion. For a useful failed attempt record the last successful step and the obstruction. When a definition changes, derive the change and its cost. Either part may stand alone. Where a scalar model fits, solve its rational affine constraints and probe boundaries. Follow one dependency path. If a simplification is meaningful, test it and preserve its scope and objections. This study runs before drafting.
4. Construct `explanation-plan.json`. Keep the opening and final goal fixed. Choose the order of intermediate ideas by the questions they resolve. For each unit record the need, derivation, bridge, symbols, evidence and any applicable alternative, inverse calculation and simplification. Record shared witnesses with their actual arguments. Check consistency of repeated identifiers. For power bounds the optional arithmetic check sums rational exponent vectors, checks the direction for signed powers, and tests strict negativity of each residual over an open interval. These checks concern the transcribed data.
5. Write the paper in discovery order, assigning space to inferential difficulty. The source review checks claims against Lean excerpts and returns a supporting paragraph for each clause or a missing link. `paragraph-map.json` records paragraph hashes, first literal symbol matches and reviewer links. These annotations can be wrong. One reader receives only the article, including the section headings. It assesses logical support and motivation separately without seeing the plan or sources.
6. When a review blocks an inference, collect additional definitions and rewrite the affected text inside its original units. Repeat the source check and the combined reading over the entire candidate. Accept a strict improvement with no worse per-unit verdict. Roll back a regression. At most two rounds are attempted. `rounds.json` summarizes decisions. The individual inputs, requests, retrievals, drafts and results remain in `discovery/rounds/`. A final separate reading receives the selected article alone. It cannot trigger editing. Preserve remaining issues in `open.json`.
7. Render `paper.md`, `paper.html`, `report.html` and `PROOF.md` from the selected version. An explicit editorial edition is separate from automatic generation. It retains the prior reading judgments.

New analyses store `reviewPolicy: "joint-v1"` in `input.json`. The source check and the combined reading can run concurrently under Codex in separate working directories. Older analyses without this field keep their original prompts and review calls, including separate motivation calls where applicable. Separate sessions may use the same underlying model. No model verdict proves the correctness of the mathematical explanation.

## Independent reviews

New books use `lean-source-v1`. The source reviewer quotes the passage supporting each clause and checks operands, hypotheses, conclusions and witness scope. When available, it also receives selected theorem types printed by Lean and pairs of order expressions that Lean found definitionally equal. The Challenger independently tests a choice against the problem and public article. A routine step needs no invented failure. The blind reader and final reader see the public text alone.

In `agent-review.json`, `lean-form` marks a literal match to one of the supplied forms. `type-assisted` means the reviewer received a type without such a match. `model-only` means it received no compiled type for this clause. A changed simple inequality with no matching form can trigger review. No match alone establishes a contradiction. Even a match cannot certify the surrounding argument. An unresolved conflict becoming uncertain earns no improvement by itself.

The extra Challenger call runs once per changed draft, including the initial draft. Archived `independent-v1` books keep their separate `semantic-lean` and `semantic-article` readings. The new procedure saves two requests on the initial article and one per changed draft before retries.

An unchanged draft keeps its findings. A worse semantic verdict on any clause or a worse challenge verdict on any unit blocks acceptance. Inspect `discovery/agent-review.json` for the first draft, `discovery/rounds/N/agent-review.json` for changed drafts and `agent-review.json` for the selected article. Remaining objections appear in `open.json`. Auditing replays stored answers offline. Translations reuse the original review and retain the original quotations.

## Reviewing the origin of an idea

Explain which constraint suggests each key move and what the move makes possible. Compare a simpler strategy only when the comparison explains a choice. A worked failure needs a `failureClause` on the plan unit pointing to a locked premise and a calculation, contradiction or checked witness showing where the attempt breaks. The engine checks that the clause exists. The source reviewer judges whether the argument supports the failure.

The combined `reader-review` response contains ordered `reader` and `motivation` arrays. Each motivation row records `origin` as `direct`, `retrospective`, `derived` or `overclaim`. A reader who finds an overclaim must report a gap even if all calculations are correct. For example, working back from 6174 to the inputs that produce it explains a known value. An independent derivation would have to obtain 6174 without taking it as the target. The distinction applies to headings and summaries too. A revision may correct the section heading and, in the first unit, the article title or abstract. The final reading still runs in a fresh session.

## Revision rules in 0.2.4

The plan chooses one form per unit. A direct step uses `alternative: null` and `fork: null`. A comparison explains a tradeoff without requiring a failure. A worked failure preserves partial progress and names the obstruction. A definition change explains the reason and cost. A rewrite preserves the planned form. The separate study can combine failure and definition change, or omit both. An omitted study or simplification produces no empty report section or artificial review issue.

The source reviewer receives the last accepted text as `previous.json` during revision. The reader and motivation reviewer still receive only the candidate article. The runner checks every locked clause independently. A changed paragraph number is allowed. A change from a positive pointer to zero rejects the candidate even if another clause gained a pointer. The source reviewer also reports new problems with assumptions, calculations, common witnesses or proof obligations. Any reported regression blocks acceptance. Read `lostSupport` and `regressions` in rejected decisions in `rounds.json`. A retry starts from the last accepted text. If neither edit passes, the earlier text and its unresolved issues remain.

Pointer checks are deterministic. Assessments of mathematical meaning depend on the reviewer. Offline replay verifies the recorded inputs and decisions without calling a model. Books created with 0.2.3 retain the original prompts and verdict-only rule.

## Five questions for reconstructing motivation

The goal is a plausible mathematical route. The result makes no claim about what the original author actually thought. The plan, the published prose and what a reader can recover are separate records.

| Question | Where the writer works it out | Where to test it |
|---|---|---|
| Which unresolved demand should come first? | Compare `designOrder` with `order` and explain the choice in `reason`. The middle units can move while the original claims stay fixed. | Read the transition to the next unit and check the motivation verdict. |
| How far can the simpler idea get? | Use `alternative` to identify an actual partial result, the obstruction, what survives, and the cost. | Compare the concrete failure with the scope of the repaired claim in `forks.json`. |
| Why introduce this definition? | State `need` and work back from the required properties in `derive`. Give the equation or substitution in `bridge`. | Read the paragraphs before the first use and compare them with the corresponding entry in `paragraph-map.json`. |
| Which choices of parameter could work? | Use `inverse` to separate the admissible range from the value in the proof. When available, inspect the finite probes and the exact affine calculation. | Check signs, endpoints, and which quantities were fixed. An interval calculated for a local model has only that scope. |
| Can a step or hypothesis be removed? | State the proposed simplification, its scope and its remaining obligations. | Compare `discovery/critique.json`, `explanation-plan.json` and the final text. A proposal need not survive. |

The plan supplies candidates. The reader checks motivation from the article alone. In the decision rule, a negative judgment in an unchanged unit also prevents acceptance. Separate model runs can disagree, so a rejection does not establish that the revised passage itself caused a new error.

## Optional source evidence

See [compiled references](proof-map.md) for `--proof-map`. With an export-based map, supply these three additional flags together on the run that reaches the statement stage.

```sh
node rea-math/scripts/cli.js decompile PROJECT Main.lean Theorem.name BOOK --provider codex \
  --proof-map MAP.json --archive GRAPH.ndjson.gz --manifest lake-manifest.json --library LIBRARY_CHECKOUT
```

The checkout must be a local Git repository at a dependency revision in the supplied manifest. The importer checks the export digest, verifies the checkout HEAD against the manifest, and compares local source bytes against committed blobs. It reads Lean text without building the project or contacting the network. It records external declaration locations, revision and digests plus exported paths through selected generated constants. Matching is lexical and bounded. Source location hints for anonymous instances are deliberately separate from generated constants. Some references remain unresolved. These resources do not modify the direct local graph. The user supplies the source and matching lockfile. A hash binds the supplied inputs, without authenticating upstream provenance.

Use `--until question`, `directions`, `scout`, `decide`, `hypotheses`, `design`, `spine`, `study` or `draft` to stop after a stage. Continue with `resume-reverse BOOK --provider codex`. If using an exported archive, supply the three archive flags again when resuming before the post-proof resource index was written. Once indexed, the book contains its own resources. To detect replacement of the whole record keep the final audit digest separately. Existing 0.2.1 through 0.2.4 publications retain their original offline audit paths.
