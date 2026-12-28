---
title: "delete-committed-rails-private-methods-module"
status: in-progress
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11985
claim: "2026-12-28T16:25:44Z"
assignee: "delete-committed-rails-private-methods-module"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/test/support/rails-private-methods.generated.ts` is a committed 451 KB copy of the `files` half of `packages/parity/eslint/rails-private-methods.json`. trails#7724 added it so a runtime package could read the Rails-private set through `railsPrivateMethods()`. Nothing imports it now: the only code that names it is the script that writes and checks it, and that script's tests. The lint rules read the gitignored JSON manifest, which stays.

Its data is on one line, so any two branches that change a Rails-private name conflict in it. It changed in 47 commits in the 30 days before 2026-12-28.

What exists only for it:

- `packages/parity/lib/api-compare/build-rails-privates-manifest.ts:135-206` (`RUNTIME_MODULE_FILE`, `RUNTIME_MODULE_PATH`, `renderRuntimePrivateMethods`, `unheldFiles`, `checkRuntimePrivateMethods`, `emitRuntimePrivateMethods`) and its `--check-runtime` arm.
- The `parity:api:privates:runtime` command: `package.json:44`, `packages/parity/lib/commands.ts:26` and `:52`, `packages/parity/lib/changed.ts:272`.
- `packages/parity/lib/bump-dry-run/steps.ts:125` and the `lib` predictor it alone reads (`packages/parity/lib/bump-dry-run/dry-run.ts:605`).
- The "Rails-private runtime artifact up to date" step, `.github/workflows/ci.yml:3008`.
- `docs/parity-gates.md:553`.

There is no Rails counterpart: this is repo tooling. The operator asked for the deletion. It makes `rails-privates-module-holds-one-file-per-line` (RFC 0423) moot.

## Acceptance criteria

- [ ] `git grep -nE 'railsPrivateMethods|rails-private-methods\.generated|privates:runtime|check-runtime' -- . ':!vendor/*/bump-ledger/reports'` finds nothing.
- [ ] `pnpm rails-privates:manifest` writes JSON manifests byte-identical to those before the change and leaves the git tree clean.
- [ ] The rails-private lint and the deprecated-manifest check still run in CI.
