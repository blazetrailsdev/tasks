---
title: "type-a-scope-that-returns-another-models-relation"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12125
claim: "2026-12-31T16:29:53Z"
assignee: "trails-tsc-follows-a-list-through-instances-and-third-files"
blocked-by: null
closed-reason: null
---

## Context

A scope whose body returns another model's relation is typed as its own model's relation. `this.scope("authors", () => User.where({ admin: true }))` on `Post` is declared as `Relation<Post>`, so `(await Post.authors())[0]` is typed `Post` where the record is a `User`. This was so before trails#12074, which kept it.

- Rails returns whatever the body returns: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154-188` and `_exec_scope` in `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572` (`instance_exec(...) || self`).
- trails does the same at run time: `packages/activerecord/lib/scoping/named.ts` (`body.call(...) || this.all()`).
- `scopeLine` in `packages/activerecord-cli/lib/type-virtualization/synthesize.ts` renders the scope's own relation for every result that extends `Relation<any, any, any>`.

## Acceptance criteria

- A scope whose body returns a relation of a different model is typed as that model's relation, in `trails-tsc` and the editor plugin.
- A scope that returns its own model's relation keeps the including class and the receiver's record type (`Relation<__Record, false, __Model>`).
- Both have a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
