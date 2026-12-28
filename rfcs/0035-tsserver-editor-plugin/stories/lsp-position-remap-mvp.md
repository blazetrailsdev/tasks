---
title: "Position remap for definition/quickInfo/completions (MVP)"
status: closed
updated: 2026-12-28
rfc: "0035-tsserver-editor-plugin"
packages: [trails-tsc]
cluster: null
deps: ["lsp-plugin-ar-dispatch"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at dfe898c189): packages/activerecord-cli/lib/ts-plugin.ts (remappedLanguageService) maps positions between the source and the virtualized file for definitions, quick info, completions and completion details (trails#10960, #10976, #11004, #11786, #11814). Tests: packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts:626, :742 and :816."
---

## Context

Synthesized declares shift line numbers; `virtualize()` already returns a
`deltas` table and `remapLine()` (`type-virtualization/virtualize.ts:370`)
inverts it. IDE features must return spans in the user's ORIGINAL coordinates.
MVP scope is the three navigation/info features: definition, quickInfo,
completions. Also confirm auto-import (`prependImports`) carries through the
snapshot so go-to-def on an injected `import type` resolves (RFC Open Q2).

## Acceptance criteria

- `virtualToOriginal` / `originalToVirtual` helpers over `deltas`.
- LanguageService proxy remaps for `getDefinitionAtPosition`,
  `getQuickInfoAtPosition`, `getCompletionsAtPosition` (+ entry details).
- Tests on the auto-import fixture: hover/def spans point at the literal
  identifier in the original file; go-to-def on an auto-imported target jumps to
  its module. Fits under the LOC ceiling. Diagnostics/rename/outline are out of scope (deferred).
