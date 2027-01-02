---
title: "trails-tsc counts an alias written before its target's attribute call as generated"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

`readInheritedMembers` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`) reads a superclass's calls in one pass to find which members it generates. An alias counts only where its target already has a type, so an `aliasAttribute` written before its target's `attribute` call is missed. `synthesizeDeclares` resolves its own `pendingAliases` until nothing changes, so the alias is generated in any order, and a subclass that retypes it does not compile.

- `set b(v: string)` in `W`; `aliasAttribute("b", "a")` then `attribute("a", "integer")` in abstract `M extends W`; `attribute("b", "string")` in `K extends M`: TS2415 and TS2430 on `K`. With the two calls in `M` swapped, it compiles.
- With `declare b: string` in `W` instead: TS2416 and TS2430 on `K`.
- A chain declared in reverse (`c` to `b`, then `b` to `a`, then `a`) fails the same way.

Rails accepts either order, because it generates alias methods lazily (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods.rb:76-78`).

The converged shape adds the columns and the `attribute` names of the class first, then repeats the alias step until the set stops growing.

Found in the review of trails#12211.

## Acceptance criteria

- The three cases above compile, and `new K().b` is `string`.
- The compile test "defines the reader and the writer that no superclass does" in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts` has the alias-first order and a reversed chain.
