---
title: "A switch whose cases all return leaves no undefined in a scope class"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

A constructor's `switch` that covers a whole union without a `default` is typed `unknown` in a class declared in a scope, because the walker cannot see that the cases cover the value. When every case ends in `return`, that guard misses it: `afterSwitch` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:2204`) requires `matched.size > 0`, and the writes have left through `exits`. Found in review of trails#12155.

`class L { a; constructor(k: 'x' | 'y') { switch (k) { case 'x': this.a = 1; return; case 'y': this.a = ''; return; } } } return new L('x').a;` is `string | number | undefined`; `tsc --strict` gives `string | number`, so a valid app can get a "possibly undefined" error.

Rails returns whatever the block returned, whatever its class: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

## Acceptance criteria

- [ ] The body above is `unknown` or `string | number`, never with `undefined`, with a row in "types a scope by the value each return form gives" in `transitive-extends-walker.trails.test.ts`.
- [ ] `switch (n) { case 1: n; }` followed by `this.a = 1` stays `number`, and a `switch` with a case that returns before any write keeps `undefined`.
