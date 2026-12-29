---
title: "parity:api:extra:tighten leaves unchanged marks alone"
status: draft
updated: 2026-12-29
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra:tighten` rewrites other packages' marks when it narrows nothing. On a clean tree at 075e726a75 it prints "narrowed 0 dimension(s)" and leaves 11 changed `packages/*/parity/extra-surface-internal-mark.json` files (flipper, inertia, kaminari, letter-opener, lograge and others). Each hunk only expands `{ "flipper": 0 }` to three lines.

`packages/parity/lib/api-compare/lint-extra-surface-ratchet.ts:232` calls `writeMarks` for every package, and `serializeBaseline` (`packages/parity/lib/api-compare/baseline-json.ts:32`) is `JSON.stringify(value, null, 2)`, while the committed files hold the one-line form Prettier keeps. Whoever runs the documented command has to revert unrelated files by hand.

## Acceptance criteria

- [ ] `parity:api:extra:tighten` on a tree with nothing to narrow leaves `git status` clean.
- [ ] When it narrows a mark, only that package's mark files change.
- [ ] A test covers both, and fails on the current writer.
