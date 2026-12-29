---
name: rea-math
license: MIT
description: Explain a Lean 4 proof as a mathematical exposition. Compare strategies from the statement, test simpler alternatives and trace each choice to its Lean declaration. Use for proof decompilation, evidence review, or independent reconstruction in English, Korean, Japanese or Simplified Chinese.
---

# REA-math

This is the plugin entry point. Resolve `../../rea-math/` relative to the directory containing this skill, inside the installed extension or plugin. Read [the workflow](../../rea-math/SKILL.md) there. Use [its CLI](../../rea-math/scripts/cli.js) by absolute path with the user's Lean project as the working directory.

Set `--provider claude` in Claude Code, `--provider gemini` in Gemini CLI or `--provider codex` in Codex. Only use a separate `--reviewer` when the user requests it. Do not silently switch services. Show which provider will receive the proof. Publish English only by default. Add translations only when explicitly requested. Use `decompile` and `audit-reverse`. For existing version 8 archives use `audit8`. Start with the strategy and direct links to the supporting declarations in `report.html`.
