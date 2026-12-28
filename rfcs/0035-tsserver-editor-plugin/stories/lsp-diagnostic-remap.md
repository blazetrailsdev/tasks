---
title: "Diagnostic + code-fix remap (parity)"
status: closed
updated: 2026-12-28
rfc: "0035-tsserver-editor-plugin"
cluster: null
deps: ["lsp-position-remap-mvp"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at dfe898c189): packages/activerecord-cli/lib/ts-plugin.ts remaps syntactic, semantic and suggestion diagnostics, code fixes, combined fixes and refactor edits, and drops an edit that overlaps inserted declarations (trails#10960, #10976, #11004, #11786, #11814). Tests: packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts:626, :641, :839, :853 and packages/trails-tsc/test/lsp-plugin.test.ts:181."
---

## Context

Post-MVP parity. `packages/trails-tsc/src/remap.ts#remapDiagnostics` already
remaps diagnostic spans for the CLI; reuse it in the LSP proxy for
`getSemanticDiagnostics`/`getSyntacticDiagnostics`/`getSuggestionDiagnostics`,
plus code-fix/refactor edit remap (`getCodeFixesAtPosition`,
`getEditsForRefactor`), dropping edits that overlap injected ranges.

## Acceptance criteria

- Editor diagnostics land on the user's original lines/columns/message text,
  matching a hand-declared equivalent.
- Code fixes/refactors produce no edits inside injected `declare` ranges.
- Tests on an error-in-class-body fixture. Fits under the LOC ceiling.
