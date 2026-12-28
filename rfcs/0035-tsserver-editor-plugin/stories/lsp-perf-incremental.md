---
title: "Editor model plugin: stop rebuilding the registry on every edit, and measure it"
status: draft
updated: 2026-06-17
rfc: "0035-tsserver-editor-plugin"
packages: ["activerecord-cli"]
cluster: null
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The model plugin works in an editor (trails#10960 and later), but its cost was never measured. `pluginFor()` in `packages/activerecord-cli/lib/ts-plugin.ts` rebuilds the model registry (`collectImportedBaseDescendants`) on every project version change, which means on every keystroke. Per-file parse caches (`extends`, state machines, constant tables) absorb part of that. There is no perf harness.

## Acceptance criteria

- An edit that does not change what the registry reads does not rebuild it; a test counts the rebuilds.
- Only the changed file is virtualized again after an edit.
- A perf harness over synthetic repos of 10, 100 and 500 models reports the p95 overhead of opening a file and of one edit. It can start as a non-blocking CI job.
