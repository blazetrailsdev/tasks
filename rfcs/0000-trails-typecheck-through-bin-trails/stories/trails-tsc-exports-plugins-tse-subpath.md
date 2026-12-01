---
title: "Declare ./plugins/tse in trails-tsc's exports so bundlers need no alias"
status: draft
updated: 2026-11-30
rfc: "0000-trails-typecheck-through-bin-trails"
cluster: follow-ups
packages: [trails-tsc, browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`browser-runtime/vite.ts:168` and `website/playground/tsconfig.json:13` alias
`@blazetrails/trails-tsc/plugins/tse` to `dist/plugins/tse.js`, because the
subpath is missing from the package's `exports`.

## Acceptance criteria

- [ ] `./plugins/tse` is added to `exports`.
- [ ] Both aliases are removed.
- [ ] The browser-runtime bundle size is unchanged; record it in the PR body.
