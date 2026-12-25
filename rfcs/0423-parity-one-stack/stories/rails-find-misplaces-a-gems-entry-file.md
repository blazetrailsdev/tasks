---
title: "rails:find prints a path that does not exist for an entry file or a file under app/"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11840
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

`findMethods` (`packages/parity/lib/rails-find.ts`) joins a method's file to its
package's `LIB_BASE`. A gem's entry file (`libEntryFile` in its
`parity.config.ts`) sits beside that directory, not in it, so
`pnpm rails:find discard_current_connection` prints
`vendor/connection_pool/v3.0.3/lib/connection_pool/connection_pool.rb:115`, a file
that does not exist. The method is in `lib/connection_pool.rb`. `parity explain
<gate> ...` resolves it with `rubyPath` in `packages/parity/lib/explain.ts`; the
story that added it froze the output of `rails:find`, so the lookup was left alone.

A file under one of the package's `extraLibPaths` has the same fault:
`pnpm rails:find select_sql` prints
`vendor/solid_cache/v1.0.10/lib/solid_cache/entry.rb`, and the method is in
`app/models/solid_cache/entry.rb`. `rubyPath` resolves that too.

## Acceptance criteria

- [ ] `pnpm rails:find discard_current_connection` and `parity explain
discard_current_connection` print `lib/connection_pool.rb` with its line.
- [ ] `pnpm rails:find select_sql` prints `app/models/solid_cache/entry.rb` with its line.
- [ ] One function resolves the path for the lookup and for a finding.
- [ ] A test covers a method and a constant of an entry file, and one of a file
      that has the entry file's basename inside the lib directory.
