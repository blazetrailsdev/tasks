---
title: "The models ts-plugin maps editor positions through the virtualizer's deltas"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10976
claim: "2026-12-01T18:26:41Z"
assignee: "record-constructor-typed-as-own-class"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord-cli/lib/ts-plugin.ts` `init().create` (trails#10960) serves a
model's virtualized text from `getScriptSnapshot`. The virtualizer inserts `declare`
lines and an interface (`VirtualizeOutput.deltas`), so tsserver positions after the
insertion point (diagnostics, quick info, go-to-definition, completions) are offset
from what the editor shows. The `.tse` half avoids this because a view is virtual anyway.

## Acceptance criteria

- [ ] Positions the language service returns for a model file map back through the
      plugin's deltas (`tsc-core/lib/remap.ts` `remapLine`), and positions the editor
      sends map forward, by decorating the `LanguageService` methods the plugin returns.
- [ ] A TS5 tsserver test shows a diagnostic and a quick-info position below the
      inserted declarations at the source line.
