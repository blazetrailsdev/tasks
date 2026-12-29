---
title: "editor-plugin-reports-a-promise-as-a-view-condition"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

`trails build` reports a promise used as a condition in a view (TS2801, at the
`.tse` line). The check is `promiseConditionDiagnostics`
(`packages/activerecord-cli/lib/tsc-wrapper/promise-conditions.ts`), called from
`typecheck` (`packages/activerecord-cli/lib/tsc-wrapper/cli.ts`).

The editor does not show it. `packages/trails-tsc/lib/lsp-plugin.ts` virtualizes a
`.tse` file and returns `info.languageService` unchanged, so it adds no diagnostic
of its own. It also runs on the `typescript-5` compiler API, while the build check
reads the `typescript/sync` API, so the check cannot be shared as written.

## Acceptance criteria

- [ ] The editor plugin reports the conditions `trails build` reports, at their
      place in the `.tse` file.
- [ ] One test table drives both checks, so that they cannot drift apart.
