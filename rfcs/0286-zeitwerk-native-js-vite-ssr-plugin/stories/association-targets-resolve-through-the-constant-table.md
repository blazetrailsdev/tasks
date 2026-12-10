---
title: "The type virtualizer resolves association class names through the constant table"
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: typed-index
packages: ["activerecord-cli", "trails-tsc"]
deps: ["generated-app-sees-a-live-constant-table"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11319
claim: "2026-12-10T01:12:32Z"
assignee: "generated-app-sees-a-live-constant-table"
blocked-by: null
closed-reason: null
---

## Context

At run time `hasMany("comments")` reaches `Comment` through `compute_type`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/inheritance.rb:255-261`,
`packages/activerecord/lib/inheritance.ts:38-60`), which tries the owner's
namespaces from the innermost out and reads `TopLevel`.

The type virtualizer answers the same question differently. It builds a
`modelRegistry` of class short name → file by walking the program
(`packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts:39-71`),
keeps the shortest path when two classes share a name (`:65-71`), and adds an
`import type` from it (`auto-import.ts:27-31`); the target name is
`classify(call.name)` or `className` (`resolve-target.ts:6-10`). So
`Admin::User` and `User` collide, an association declared inside `Admin::Post`
cannot prefer `Admin::Comment`, and the type an editor shows can differ from
the class the query returns.

## Acceptance criteria

- [ ] With a constant table present, an association's target type is resolved
      by cpath in `compute_type`'s candidate order, from the declaring class's
      own cpath.
- [ ] A fixture with `User` and `Admin::User`, and an association from
      `Admin::Post` to `comments`, types each as the class the runtime
      resolves. The same fixture is asserted at run time, so the two cannot
      drift apart silently.
- [ ] With no table (a standalone ActiveRecord project, the type check of a
      package), the existing registry is used unchanged.
- [ ] `className:` with a `::`-qualified name resolves from the top level.
- [ ] The ESLint restriction that keeps `activerecord-cli` from importing
      `@blazetrails/zeitwerk` (`eslint.config.mjs:1463-1490`) is respected:
      the table is read as data, not through the loader.

## Notes

Whether `modelRegistry` can then be deleted for applications is a follow-up
to file from this story's findings, not part of it.
