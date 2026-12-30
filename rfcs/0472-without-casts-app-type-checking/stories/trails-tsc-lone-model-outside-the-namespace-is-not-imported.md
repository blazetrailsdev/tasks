---
title: "trails-tsc does not import a lone model from an unrelated namespace"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12049
claim: "2026-12-30T00:45:32Z"
assignee: "trails-tsc-flags-skip-time-zone-writes-made-outside-the-model-file"
blocked-by: null
closed-reason: null
---

## Context

Rails `compute_type` tries the owner's namespace, each enclosing one, then top level, and raises `NameError` otherwise (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/inheritance.rb:247-273`).

With no constant table, the port in `packages/activerecord-cli/lib/type-virtualization/auto-import.ts:7` returns the only candidate without checking its namespace (`if (named.length < 2) return named[0]`). `User.hasMany("posts")` in an app whose only `Post` is `blog/post.ts` is therefore typed as `Blog::Post`, where Rails raises. trails#12034 applied the namespace walk only when two or more models share the name.

Converged shape: a lone candidate goes through the same walk. The registry records no model root, so the walk cannot tell `models/post.ts` (top level) from `blog/post.ts` for one candidate; the root has to be passed in, or the table path (`packages/activerecord-cli/lib/type-virtualization/constant-table.ts:52`) used here too.

## Acceptance criteria

- [ ] A lone model in a namespace that does not enclose the referrer is not imported
- [ ] A lone top-level model is still imported from any namespace
- [ ] The editor plugin and `trails-tsc` give the same answer
- [ ] An auto-import test covers it and fails on the code of trails#12034
