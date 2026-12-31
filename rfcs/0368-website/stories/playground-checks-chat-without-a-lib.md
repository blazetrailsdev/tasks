---
title: "playground-checks-chat-without-a-lib"
status: draft
updated: 2026-12-31
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The playground's editor checks an app with TypeScript 5.9
(`packages/website/playground/src/host/type-check.ts`, `readConfig`), which has no
`lib.es2025.d.ts`. `examples/chat/tsconfig.json` has `"lib": ["ES2025", "ESNext.Temporal"]`, so
TypeScript drops both names and checks the app with no library at all. Running `typeProblems`
over the unedited chat app reports over a thousand problems, such as "Cannot find name
'Record'" and "Cannot find name 'URL'". The other starters use a `lib` that TypeScript 5.9 has.

`devise-gallery-type-checks` gave the checker `lib.esnext.temporal.d.ts` and the smoke test an
assertion that the unedited gallery has no problems (`#problems[data-files]`,
`scripts/smoke-devise.mjs`). Chat has no such assertion.

## Acceptance criteria

- `readConfig` checks an app whose `lib` names a library TypeScript 5.9 does not have with the
  newest one it has, and not with none.
- The editor shows no problems in the unedited chat app, or a story is filed for each cause left.
- The smoke test asserts it.
- An app with `"lib": ["ESNext"]` has `Temporal`'s types. TypeScript 6's `lib.esnext.d.ts`
  references `esnext.temporal`; the 5.9 copy the playground ships does not.
