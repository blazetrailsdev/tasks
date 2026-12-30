---
title: "Thor's class macros type-check in a subclass"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["thor", "trailties", "activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12083
claim: "2026-12-30T18:48:47Z"
assignee: "thor-class-macros-type-check-in-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

`class App extends Thor { static { this.desc("install", "…"); } }`, the first example of every Thor guide, does not compile: TS2684, "The 'this' context of type 'typeof App' is not assignable to method's 'this' of type 'ThorClass'". The macros in `packages/thor/lib/thor.ts:117-260` take `this: ThorClass`, which is `typeof Thor & Omit<BaseClass, …>` (`packages/thor/lib/thor.ts:68`), and `Thor` does not declare the `BaseClass` members that `include(Thor, Base)` adds at run time. An instance has the same gap: `this.options` is missing from a subclass, so `packages/activerecord-cli/lib/cli.ts:43-46` declares it by hand.

About 30 files in `packages/trailties/lib/commands`, `packages/activerecord-cli/lib/cli.ts` and `packages/solid-queue/lib/cli.ts:12` work around it with `const klass = this as unknown as ThorClass`. Upstream: `Thor::Base::ClassMethods`, `vendor/thor/v1.5.0/lib/thor/base.rb`, included into `Thor` at `vendor/thor/v1.5.0/lib/thor.rb`.

`thor` is on `parity/type-tests-pending.json` for this reason.

## Acceptance criteria

- `this.desc`, `this.methodOption`, `this.classOption`, `this.map`, `this.start` and an instance's `this.options` type-check in a class that extends `Thor`, and in one that extends `Thor.Group`.
- `packages/thor/dx-tests/readme.test-d.ts` holds those calls, and `thor` leaves `parity/type-tests-pending.json`.
- The `as unknown as ThorClass` casts in `packages/*/lib` are gone, and `pnpm parity:lint:counts` reports the drop.
- No run-time change.
