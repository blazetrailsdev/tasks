---
title: "AGENTS.md: rename every CLAUDE.md, keep a one-line @AGENTS.md import, and rewrite the citations"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts", "parity"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

AGENTS.md is for developing trails (owner, 2026-12-03). There are 21 `CLAUDE.md` files: the root (2,041 lines, 57 sections) and 20 under `packages/*/`. Code cites them 748 times across 244 non-Markdown files, in the receipt shape `CLAUDE.md, "<Section title>"`: lint rules under `eslint/` and `packages/parity/eslint/`, parity scripts, `.github/workflows/ci.yml`, call-mismatch baselines, and the `// @ts-expect-error TS2417: CLAUDE.md, "Override signature on the static side".` spelling. Six files read or name the file by path (`packages/parity/lib/legacy-script-names.ts`, `package-summary.ts` and their tests, `packages/parity/test/changed.test.ts`, `packages/website/src/lib/parity.test.ts`).

Claude Code loads `CLAUDE.md`, not `AGENTS.md`, and follows an `@path` import inside it.

## Acceptance criteria

- [ ] Each `CLAUDE.md` is `git mv`ed to `AGENTS.md` in the same directory, with no content change, so history follows the rename.
- [ ] Each directory gets a new `CLAUDE.md` whose only line is `@AGENTS.md`. A Claude Code session in the repo loads the same rules as before (checked with `/memory`).
- [ ] Every `CLAUDE.md, "<Section>"` citation in code, configs and baselines is rewritten to `AGENTS.md, "<Section>"`, and the six path readers read `AGENTS.md`.
- [ ] A test fails on any `AGENTS.md, "<Section>"` citation whose heading does not exist in the cited file, so the distribute story cannot leave one dangling.
- [ ] `.github/copilot-instructions.md` points at `AGENTS.md`.
- [ ] One mechanical rename, under the CLAUDE.md single-rename exception to the PR size ceiling; the PR body says so.
