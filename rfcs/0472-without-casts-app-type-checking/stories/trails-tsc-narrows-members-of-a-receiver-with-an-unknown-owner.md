---
title: "trails-tsc-narrows-members-of-a-receiver-with-an-unknown-owner"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

trails#12060 works out which models a write to `skipTimeZoneConversionForAttributes` (`x` below) reaches by scope and value flow. Rails skips only the names in the list the class holds at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69,83-88`), so a model whose list never changes should keep `TimeWithZone`.

`ownerOf` in `packages/activerecord-cli/lib/type-virtualization/value-flow.ts` returns the class or object literal a receiver holds, or `undefined` when it cannot tell. `usesOf` then matches every member of that name in the file. With `class B { k: any = User; g() { log(this.k); } }` in the file, these flag `User` as well as `Post`, where the name matching before trails#12060 flagged only `Post`:

- `const o: any = { k: Post }; log(o); o.k.x = [];`: `o` is passed on, so `ownerOf` gives up on the literal.
- `class A { k: any = Post; } function f(h: any) { h.k.x = []; } f(new A());`: `h` is a parameter, and `ownerOf` does not follow its arguments.

Over 3,268 generated single-file writes, 867 flag `User` from an unrelated member of the same name where the earlier code did not.

An unknown receiver may use the owners its value reaches only when every value that reaches it has a known owner. In `f(new A()); f(load());`, `load()` can return a `B`, so the match on every member has to stay.

`isChangedLater` in the same file also walks from each list separately. 330 repeats of `const l0 = Post.x; a.push(l0); log(l0);` with numbered names (992 lines) take about 1.2s in `readSkipListWrites` and grow quadratically.

## Acceptance criteria

- Both cases above flag only `Post`, in `trails-tsc` and in the editor plugin.
- With `f(new A()); f(load());`, the second case still flags `User`.
- The 992-line file above takes under a second in `readSkipListWrites`.
- Every "types only the columns ..." and "types each column ..." case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` still passes.
