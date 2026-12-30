---
title: "A package's count of callback parameters typed never cannot rise"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

A parameter typed `(x: never) => unknown` or `(...args: never[]) => unknown` accepts any callback, but an unannotated callback then gets `x: never`, so `x.anything` is TS2339. Neither `no-explicit-any` nor the bare-`unknown` count sees it. The type tests for `jwt` passed while `jwks: async (options) => options.kidNotFound` did not compile.

A checker scan of the emitted `.d.ts` files at trails `b4a4ce85df` (2026-12-30) found 75 public methods in 18 packages: warden 15, ruby-compat 13, omniauth 12, actionpack 12, and 23 in the other 14. The scan is an upper bound: not every one was compiled against a sample call.

`packages/parity/lib/unknown-count.ts` already builds the base ref in a temporary worktree and compares each declaration file against it. This count is the same kind of ratchet.

A type parameter bound such as `new (...args: never) => T`, or `F extends (...args: never[]) => unknown`, is correct and must not count. Nor must a `this: never`.

## Acceptance criteria

- A gate counts, per emitted declaration file, the public functions and members that take a callback whose parameter is contextually `never`, directly or through an option of an object parameter (`{ with: (value: never) => … }`). It fails when a file is above its count at the base ref.
- It resolves aliases: `type Callback = (...args: never[]) => unknown` in `packages/warden/lib/hooks.ts:6` counts at each method that takes a `Callback`.
- `@internal`, private and protected members, constraints, constructor types and `this: never` do not count.
- A callback whose value Ruby itself does not know has a receipt in the two shapes `docs/parity-gates.md` allows, or is typed `unknown`. The choice is written in `docs/parity-gates.md`.
- Tests plant one of each counted shape and one of each excluded shape.
- CI runs it beside the bare-`unknown` count and the added time is stated in the PR.
