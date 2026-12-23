---
title: "trails-tsc-ts-plugin-discards-remapped-service"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11766
claim: "2026-12-23T16:01:39Z"
assignee: "lower-trailties-test-missing-mark"
blocked-by: null
closed-reason: null
---

## Context

A generated app's `tsconfig.json` names `@blazetrails/trails-tsc/ts-plugin`. Its `create`
(`packages/trails-tsc/lib/lsp-plugin.ts`) loads `@blazetrails/activerecord-cli/ts-plugin` in a
`Thread`, calls `plugin.init({ typescript }).create(info)` and discards the language service it
returns, then returns `info.languageService`. That discarded service is the one that maps virtual
positions back to the source (`remappedLanguageService`, `packages/activerecord-cli/lib/ts-plugin.ts`).
The host is patched, so models are virtualized, but diagnostics, quick info and edits below the
inserted declarations come back at unshifted positions. Read in the code during the trails#11738
review, not reproduced in an editor.

## Acceptance criteria

- The service `@blazetrails/trails-tsc/ts-plugin` returns answers with the models plugin's remapped
  positions once that plugin has loaded.
- A test drives `@blazetrails/trails-tsc/ts-plugin` and asserts a diagnostic below a model's inserted
  declarations is reported at its source line. The test fails without the fix.
