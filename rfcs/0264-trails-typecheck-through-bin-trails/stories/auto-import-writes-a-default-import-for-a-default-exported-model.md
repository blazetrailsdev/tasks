---
title: "type-virtualization: auto-import writes a default import for a default-exported model"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

Found while working trails#11017.

Both model walkers register a default-exported model under its declared name:
`collectBaseDescendants`
(`packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts:51-57`)
and `collectImportedBaseDescendants` (`import-extends-walker.ts`). So for
`export default class Post extends ApplicationRecord`, `modelRegistry` maps
`Post` to its file.

`resolveAutoImports`
(`packages/activerecord-cli/lib/type-virtualization/auto-import.ts`) then writes
`import type { Post } from "./post.js";` for a file whose association targets
`Post`. That is a named import of a module that has only a default export, so
the virtualized file fails with TS2305/TS2614 and the association reader has no
type. Before trails#11017 the checker walk keyed such a class as `default`, so
no import was written at all and the reader named an unbound `Post`.

Only a descendant of `ActiveRecord::Base` is a model
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`), however it
is exported.

## Acceptance criteria

- The registry records how each model is exported, and `resolveAutoImports`
  writes `import type Post from "./post.js";` for a default-exported one.
- A test covers an association targeting a default-exported model on both the
  checker path and the TypeScript 5 plugin path.
