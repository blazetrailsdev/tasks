---
title: "ts-plugin-remaps-every-positional-language-service-method"
status: done
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11786
claim: "2026-12-24T03:01:56Z"
assignee: "build-watch-survives-a-failed-boot-eager-load"
blocked-by: null
closed-reason: null
---

## Context

`remappedLanguageService` (`packages/activerecord-cli/lib/ts-plugin.ts`) maps positions between a
model's virtual text and its source method by method. trails#11766 made `@blazetrails/trails-tsc/ts-plugin`
serve it and added `organizeImports`, `provideInlayHints`, `getEditsForFileRename` and
`getNavigateToItems`. These members of TypeScript 5.9's `LanguageService` that take or return a
position are still inherited, so they read and answer virtual positions for a virtualized file:
`getSyntacticClassifications`, `getSemanticClassifications`, `getCompletionEntrySymbol`,
`getNameOrDottedNameSpan`, `getBreakpointStatementAtPosition`, `getSmartSelectionRange`,
`getFileReferences`, `getNavigationBarItems`, the call hierarchy methods, `getTodoComments`,
`getBraceMatchingAtPosition`, `getIndentationAtPosition`, `getDocCommentTemplateAtPosition`,
`isValidBraceCompletionAtPosition`, `getJsxClosingTagAtPosition`, `getLinkedEditingRangeAtPosition`,
`getSpanOfEnclosingComment`, `toLineColumnOffset`, the comment toggles,
`getMoveToRefactoringFileSuggestions`, `preparePasteEditsForFile` and `getPasteEdits`. Listed from
`typescript.d.ts`, not each reproduced.

## Acceptance criteria

- Each member above maps its position arguments and results for a virtualized file, or is shown not
  to need it.
- A test calls smart selection, call hierarchy, brace matching and file references below a model's
  inserted declarations and asserts source positions.
