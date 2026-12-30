# Codex, Claude Code and Gemini CLI

The proof explorer and `audit-reverse` work offline. For a new analysis, install Node.js 22+, Python 3.9+ and the CLI you intend to use. Sign in to that CLI in a terminal first. You only need a second account or CLI if you choose a second service. REA-math uses each client's own model settings and authentication.

| Service | CLI check | User skill directory | Invoke in a new session |
|---|---|---|---|
| Codex | `codex --version` | `~/.codex/skills/rea-math` | `$rea-math` followed by a request |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude --version` | `~/.claude/skills/rea-math` | `/rea-math` followed by a request |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `gemini --version` | `~/.gemini/skills/rea-math` | Check `/skills list`, then ask Gemini to use `rea-math` |

## Install a standalone skill

From the unpacked repository or skill ZIP, run **one** of these commands. Use `all` for all three folders. This only copies the skill and its runtime. It does not install a CLI, read account credentials, or overwrite an existing installation.

```sh
node rea-math/scripts/install.js codex
node rea-math/scripts/install.js claude
node rea-math/scripts/install.js gemini
node rea-math/scripts/install.js all
```

To install for one Lean project, change to that project and run the installer by absolute path with `--project`. For an upgrade move the old `rea-math` folder outside the host's skills directory first. To uninstall, remove only the installed skill directory. Refresh the host or start a new session.

## Install the plugin or extension

The full distribution includes a plugin entry in `skills/rea-math` and a shared runtime in `rea-math`. Keep both. Choose one installation method per host to avoid duplicate entries. Use an unpacked copy in a trusted location. Run the relevant commands from its root.

```sh
# Codex
codex plugin marketplace add "$PWD"
codex plugin add rea-math@rea-math

# Claude Code
claude plugin marketplace add "$PWD"
claude plugin install rea-math@rea-math

# Gemini CLI
gemini extensions link "$PWD"
```

Claude Code namespaces plugin skills. Use `/rea-math:rea-math` for the plugin and `/rea-math` for the standalone skill. The Gemini link follows the directory, so keep the full distribution in place. See [Claude plugins](https://code.claude.com/docs/en/plugins/manifest-reference) and [Gemini extensions](https://geminicli.com/docs/extensions/reference/).

## Generate and review

The following commands use an example project, file and theorem. Replace those arguments before running. The analysis writes a fresh directory. You can run the CLI without installing the skill.

```sh
cli=rea-math/scripts/cli.js
node "$cli" decompile ./project Solution.lean Solution.main ./book --provider claude --reviewer gemini --until decide
node "$cli" resume-reverse ./book
node "$cli" audit-reverse ./book
```

- `--provider codex|claude|gemini` sets both roles. Omit `--reviewer` for a single provider. The repository default is Codex. Standalone skills in the standard Claude and Gemini directories default to their own CLI. `REA_PROVIDER` overrides that default. Explicit arguments have priority.
- `--writer` can substitute for `--provider`. Both `--writer` and `--reviewer` accept a built-in name or an executable path. Custom executables receive `{stage,prompt,files}` on standard input and return the raw artifact on standard output. Use `./claude` to select a custom executable named `claude`. For 6.0 and 7.0 generation use `--writer` and `--reviewer`.
- New jobs record the initial role selections in `input.json`. A plain `resume-reverse` uses those selections. A new `--provider` selects both roles for that invocation. Repeat explicit overrides on subsequent resumes. Custom executable paths are never loaded from a job. Pass those paths again when needed.
- The reviewer compares the reconstruction against the Lean excerpts, inspects the constraints and checks disputed claims with additional evidence.
- With `lean-source-v1`, `source-review` rows must include `alignment`, one `[status, quote]` pair per support pointer. Quote the mapped paragraph literally (up to 400 characters). A zero pointer requires `["uncertain", null]`. Only this reviewer receives optional `lean-types.json`. The `challenger` sees the problem and article alone. Both stages repeat on changed drafts with the round prefix.
- With archived `independent-v1` books, custom reviewers must also handle `semantic-lean`, `semantic-article` and `challenger`. Changed drafts repeat the last two stages with a `rounds/1/` or `rounds/2/` prefix. Keep each request in its own session. See [independent reviews](motivated.md#independent-reviews).
- `replay8` uses the saved reviewer when present. `test8` accepts `--provider` or `--reviewer`. Audits use stored answers and do not invoke a model.

## Data and troubleshooting

Generation can incur charges. Each workflow stage sends its prompt and selected material to the corresponding CLI. The first search gets the statement and definitions. Later stages may receive the entire comment-stripped proof. A separate reviewer can also receive source excerpts and draft material. Use projects you are allowed to share. Inspect the chosen client's logging, extensions and data settings.

Codex runs with read-only access to a temporary directory. [Claude print mode](https://code.claude.com/docs/en/cli-reference) and [Gemini headless mode](https://geminicli.com/docs/cli/headless/) receive the stage files on standard input. Claude uses an empty built-in tool list and strict MCP configuration. Gemini uses a [deny-all tool policy](https://geminicli.com/docs/reference/policy-engine/) with extensions disabled. The [Gemini automation trust flag](https://geminicli.com/docs/cli/trusted-folders/#headless-and-automated-environments) applies only to an empty temporary directory created for that call. No project trust setting is changed. Neither CLI is a security boundary against locally configured extensions or hooks.

If generation stops, check the reported CLI and login, update the CLI if an option is unavailable, then run `resume-reverse`. There is no automatic fallback to another service. Gemini input above 8 MiB is rejected before invocation. Model context limits may be lower. For a smaller analysis choose a narrower entry file or theorem.
