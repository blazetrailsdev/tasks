---
title: "type-a-non-null-call-and-a-write-that-always-runs-in-a-scope-class"
status: draft
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two forms read from a class declared in a scope are typed wider than `tsc` types them, so a valid app gets an error. Found in review of trails#12155, in `packages/activerecord-cli/lib/type-virtualization/walker.ts`.

- **A non-null call.** `class L { g?: () => Page; } return new L().g!();` is `Page | undefined`; `tsc` gives `Page`.
- **A constructor write in a statement that always runs.** `isOpaque` (`walker.ts:2126
2396`) reads every loop, `switch` and `try` as one that may not run. Each of these adds `undefined`, or the value written before, which `tsc` leaves out:
  - `switch (a) { case 1: this.a = 1; break; default: this.a = true; }`
  - `do { this.a = 1; } while (b);`
  - `try { this.a = 1; } finally {}`, and a write in the `finally` block
  - `for (;;) { this.a = 1; break; }`

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- [ ] Each form above has the type `tsc --strict` gives it, with a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`.
- [ ] No constructor body is typed narrower than `tsc` types it: a `break`, `continue` or `return` before the write keeps the earlier value.
