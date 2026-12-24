---
title: "The parity pre-commit and pre-push hooks run in any repository"
status: done
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity, scripts]
deps: [parity-comparison-stack-runs-as-one-command]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11792
claim: "2026-12-24T11:14:34Z"
assignee: "parity-eslint-manifest-dir-is-per-config"
blocked-by: null
closed-reason: null
---

## Context

Trails' local hooks are husky files: pre-commit runs lint-staged and then `parity staged`, pre-push runs `parity pre-push`, and post-merge and post-rewrite run `scripts/lint-rewritten-files.sh`. The Sidekiq repository is to have the same workflow (operator, 2026-12-22).

`parity staged` depends on trails' tree: it calls `scripts/link-vendor.sh`, `scripts/typecheck.mjs` and `pnpm papers`, regenerates `docs/ruby-ts-conventions.md`, and matches `packages/<dir>/lib`. `parity pre-push` accepts only packages under `packages/`.

## Acceptance criteria

- [ ] `parity staged` regenerates only what the repository has. The papers, conventions-doc, vendor-link and typecheck steps are config entries, absent by default; trails sets them and behaves as it does now.
- [ ] `parity pre-push` checks types and refuses a push whose changed packages have no passing `parity:changed` record, in a root-level `lib/` layout too.
- [ ] The rewritten-files lint and the raw control-byte check ship as parity commands, so a consumer's hook files are one line each.
- [ ] `packages/parity/README.md` has the four hook files to copy, and a test runs each of them in a fixture repository: one commit that passes and one that is refused.
