---
title: "Test the ts-plugin's remaining mapped language service methods"
status: in-progress
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11814
claim: "2026-12-24T15:44:34Z"
assignee: "global-skip-groups-score-or-receipt-trailties-definitions"
blocked-by: null
closed-reason: null
---

## Context

trails#11786 mapped every positional `LanguageService` member in `packages/activerecord-cli/lib/ts-plugin.ts` between a model's virtual text and its source. These have no test in `packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts`, so a wrong offset in them would go unnoticed:

- `isGenerated` (`ts-plugin.ts:467`), which leaves a call hierarchy item that only inserted text holds out of `prepareCallHierarchy`, `provideCallHierarchyIncomingCalls` and `provideCallHierarchyOutgoingCalls` (`:691-709`). The existing call hierarchy test covers only source functions.
- `getIndentationAtPosition` (`:721`), `getDocCommentTemplateAtPosition` (`:723`), `isValidBraceCompletionAtPosition` (`:725`), `getJsxClosingTagAtPosition` (`:727`), `getLinkedEditingRangeAtPosition` (`:729`).
- `getMoveToRefactoringFileSuggestions` (`:750`), `preparePasteEditsForFile` (`:756`), `getPasteEdits` (`:761`).

No Rails counterpart: this is the TypeScript editor plugin.

## Acceptance criteria

- A test calls each member above below a model's inserted declarations and asserts source positions, or the value the unvirtualized source gives where the result carries no position. The JSX and linked-editing members use a virtualized `.tsx` file, or are shown to be unreachable for a model and removed.
- A test shows that a call hierarchy item held only by inserted text is left out, and fails when `isGenerated` is removed.
- Any mapping the tests show to be wrong is fixed.
