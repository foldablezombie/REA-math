# Release REA-math

[Changelog](../CHANGELOG.md) · [Version registry](../rea-math/versions.json) · [Release workflow](../.github/workflows/release.yml)

The last entry in `rea-math/versions.json` is the source version. The last entry without a `-dev` suffix is the stable download and citation version. The list starts with 0.2.5, which introduced the prediction policy. Older formats keep their existing readers. Retain past entries so older books can still be audited. If a change affects replay, preserve the old prompts, policy and renderer, and test old receipts before registering a new format.

## Start development

Append the next version with a `-dev` suffix, such as `0.2.6-dev`, and add an Unreleased section to the changelog. Run `npm run versions:sync`. Commit the registry and generated files together. The CLI, skill and plugin manifests use the source version. The README distinguishes the checkout from the stable release. The website, downloads and citation continue to describe the stable release.

## Publish a stable version

1. Append the final version without the suffix. Keep the development entry. Give the changelog section a linked heading matching the previous stable entry and write release notes. Add a corresponding release entry and update the feature descriptions in README.md and the four i18n/README_*.md files. Keep the versions of previous experiments and linked reports intact.
2. Run `npm run versions:sync`, `npm run versions:check` and `npm run test:all` in a checkout with the [test dependencies](development.md) installed. Review the diff, merge into main, and let CI finish.
3. From the clean main commit, run these commands. The push publishes a public release and updates the site.

```sh
tag="v$(node -p "require('./rea-math/scripts/release').version")"
node tools/versions.js check "$tag" &&
git tag -a "$tag" -m "REA-math $tag" &&
git push origin "refs/tags/$tag"
```

The workflow tests the tag, generates the three ZIPs from tracked files in the tagged commit, verifies SHA-256 and smoke-tests each CLI. It builds the four-language site with the pinned study archive. The publishing job uploads the tested ZIPs and checksum file to a draft, checks GitHub's digests, publishes, updates gh-pages and requests a Pages build. Re-running the same release resumes missing uploads or retries Pages without replacing public files. A conflicting digest requires inspection. Do not move a public tag or silently replace a published ZIP.

For an offline packaging check, use `python3 tools/package.py /path/to/empty-directory "$tag"` on a committed stable version. GitHub's source archives are separate from the three product ZIPs.

## Check an installed skill

From a freshly extracted release or the intended source checkout, run the following. Use `claude` or `gemini` instead of `codex` for those hosts.

```sh
node rea-math/scripts/install.js codex --check
node rea-math/scripts/install.js codex --update
```

A version mismatch causes the check to exit with status 1. The second command explicitly installs the selected source and backs up a previous version outside the skills directory before replacing it. The default install keeps existing files. Use the stable ZIP if you want the published version. Start a new agent session to load the updated skill instructions.
