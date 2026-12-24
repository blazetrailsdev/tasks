---
title: "ts-plugin-auto-import-of-a-model-an-inserted-import-names"
status: in-progress
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11814
claim: "2026-12-24T15:44:34Z"
assignee: "global-skip-groups-score-or-receipt-trailties-definitions"
blocked-by: null
closed-reason: null
---

## Context

A model the ts-plugin virtualizes carries inserted lines such as `import type { Follow } from "./follow.js";` (examples/twitter-clone `app/models/user.ts`). When the source does not import `Follow` itself and the user accepts its auto-import completion, TypeScript answers with a `TypeOnlyAlias/` entry whose edit turns the inserted `import type` into `import`. That edit lies in inserted text, so `changes` in `packages/activerecord-cli/lib/ts-plugin.ts` drops it and the editor receives `textChanges: []`: the name is completed and no import is written. Measured in trails#11786 with `getCompletionsAtPosition` and `getCompletionEntryDetails` at `export const favorite = () => Follo;`. `getCodeFixesAtPosition` maps its edits through the same function, so the "cannot be used as a value" fix is expected to be empty the same way; that was read, not reproduced.

No Rails counterpart: Ruby autoloads the constant and writes no import.

## Acceptance criteria

- Accepting the completion of a model that only an inserted `import type` names adds a value import of it to the source.
- The import's specifier uses the extension the file's other relative imports use (`./follow.ts` in twitter-clone).
- The matching code fix does the same.
- A test drives the ts-plugin for both and fails without the fix.
