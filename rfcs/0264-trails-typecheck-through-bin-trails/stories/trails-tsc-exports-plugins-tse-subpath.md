---
title: "Declare ./plugins/tse in trails-tsc's exports so bundlers need no alias"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: follow-ups
packages: [trails-tsc, browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#10976
claim: "2026-12-01T18:26:41Z"
assignee: "record-constructor-typed-as-own-class"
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
