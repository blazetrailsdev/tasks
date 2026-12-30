---
title: "A self-named association finds the top-level model when an engine has one of the same name"
status: draft
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`selfNamedTargets` (`packages/activerecord-cli/lib/type-virtualization/auto-import.ts`) finds the top-level model for an association named after its owner through `topLevel`, which needs one directory that contains every model of that name. With `/a/app/models/author.ts`, `/a/app/models/admin/author.ts` and `/a/engines/blog/app/models/blog/author.ts`, no directory does, so `belongsTo("author")` in `admin/author.ts` is typed as `Admin::Author` itself.

Rails tries `::Author` first, whatever other `Author` constants exist (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/reflection.rb:426-432`, `_klass`). Found in the review of trails#12050 (finding H).

Converged shape: a model file directly in an `app/models` directory is top-level by itself. The directory comparison is the fallback for an app without that layout.

## Acceptance criteria

- In the layout above, `belongsTo("author")` in `admin/author.ts` is typed `import("../author.js").Author`.
- A case in `packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts` covers it.
