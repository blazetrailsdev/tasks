---
title: "The models ts-plugin maps formatting, classification, navigation and code-fix positions"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11004
claim: "2026-12-02T04:56:39Z"
assignee: "generated-app-build-intermittent-view-ivar-types"
blocked-by: null
closed-reason: null
---

## Context

trails#10976 decorated the models ts-plugin's `LanguageService` (`packages/activerecord-cli/lib/ts-plugin.ts`, `remappedLanguageService`) so positions map through the virtualizer's deltas. These are mapped: diagnostics with related information, quick info, definitions, type definitions, implementations, references, `findReferences`, rename info and locations, document highlights, signature help and completions.

These still return positions in the virtualized text for a model file:

- `getFormattingEditsForRange` and `getFormattingEditsForDocument`
- `getEncodedSemanticClassifications` and `getEncodedSyntacticClassifications`
- `getNavigationTree` and `getOutliningSpans`
- `getCodeFixesAtPosition` and `getApplicableRefactors` / `getEditsForRefactor`, whose text changes carry spans

Applying a formatting or code-fix edit in a virtualized model is the risky case: the edit would land at the wrong offset.

## Acceptance criteria

- [ ] Each listed API maps incoming positions forward (`toVirtual`) and the spans it returns back (`toSource`).
- [ ] Edits that fall inside an inserted block are dropped.
- [ ] The TS5 tsserver test in `packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts` covers a formatting edit and a code fix below the inserted declarations.
