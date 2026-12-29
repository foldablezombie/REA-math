# Why look at the last digit?

[Try the 6174 example](https://foldablezombie.github.io/REA-math/#kaprekar) · [Read the Lean definitions and theorem](https://github.com/galyavin/kaprekar-cycles-lean/blob/da1c63f6fe2a221f102261a7407690255cbe143a/Solution.lean#L34-L58)

The README and homepage summarize a small experiment with **one model, one Lean theorem and two ways to ask for an explanation**. Both use the same five calls. The difference is what the workflow asks the model to explain and review. A general AI can also give a motivated explanation when prompted.

## The mathematical step

The theorem checks that one step takes 6174 back to itself. We also asked about all four-digit strings that give 6174 in one step, allowing leading zeros. Sort the digits from largest to smallest. Subtracting the reversed arrangement pairs the thousands with the units and the hundreds with the tens. Call the two digit differences p and q. The demo labels them x and y.

- The decimal weights give 999p + 90q = 6174.
- Dividing by 9 gives 111p + 10q = 686.
- Every multiple of 10 ends in 0. Since p is a digit, 111p ends in p. The last digit of 686 therefore fixes p at 6. Substitution gives q = 2.

The [published REA-math article](kaprekar/paper.html) bounds the possible digit differences instead. The six experimental explanations below use the last digit. The [384 matches](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) come from a separate enumeration.

## Six excerpts from the final explanations

Both sets derived the same conditions in all three runs. The direct explanations performed the modular calculation. The three explanations with a motivation requirement also identified the feature that makes this calculation useful. The excerpts retain the letters p and q from the original texts.

| Run | Direct explanation | Explanation with motivation |
| --- | --- | --- |
| 1 | Reducing modulo 10 gives p ≡ 6 (mod 10). The digit bounds force p = 6. | The remaining coefficient of q is divisible by ten, making the units digit particularly informative [L39-L40] [L54-L58]. |
| 2 | Reduction modulo 10 yields p ≡ 6 (mod 10). Since 0 ≤ p ≤ 9, necessarily p = 6. | After division, the coefficient of q is 10 and that of p is 111 ≡ 1 (mod 10), so reduction modulo 10 determines p within its digit bounds. |
| 3 | Reducing modulo 10 yields p ≡ 6 (mod 10). Since 0 ≤ p ≤ 9, necessarily p = 6. | Because the second term is divisible by ten, reduction modulo ten isolates p. Thus p ≡ 6 mod 10. The bound 0 ≤ p ≤ 9 forces p = 6. |

## What changed between the two runs in each pair?

Both conditions used Codex with the same model (`gpt-6.3-astra`), medium reasoning effort, the same five definitions and theorem, and a target of 700–950 English words. The experimental workflow used REA-math's statement extraction and model interface. It ran three pairs of five-call analyses.

1. Read only the statement and definitions, then save a short calculation. The motivation condition also asked why the approach should work.
2. Read the source and the saved calculation. Both conditions requested a direct proof, a general identity, and necessary and sufficient conditions on the inputs.
3. Review the draft without the source and suggest local fixes.
4. Compare the revised text to the source and correct substantive errors. In steps 3 and 4, the motivation condition also asked reviewers to check the reasons for each choice and flag hindsight presented as discovery.
5. Review the final article alone under the same instructions for both conditions.

The writing instructions differed in this passage.

**Direct**

> Present the argument directly, with definitions, deductions and checks in a clear mathematical order. Focus on what each step establishes and how it follows.

**With motivation**

> Reconstruct a plausible discovery path. Before giving key moves, explain how the constraints suggest them and why they help. Where meaningful compare a simpler attempt, its success and obstacle. Do not invent detours.

The comparison concerns what appears in the explanations. It does not measure how much a reader learned or establish a performance ranking across AI systems. The same model handled all reviews. The workflow did not run Lean or formally verify the additional arguments.
