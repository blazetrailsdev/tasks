---
title: "state-machines' macro reader exports only what is used"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: ["state-machines"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12161
claim: "2027-01-01T12:51:33Z"
assignee: "state-machines-macro-reader-exports-only-what-is-used"
blocked-by: null
closed-reason: null
---

## Context

`packages/state-machines/lib/macro-machines.ts:72` exports `readCall`, and its only caller is `machinesOf` in the same file (line 212). The package's `./*.js` export makes it public. It has no Ruby counterpart: it is a static reader, for `trails-tsc`, of the arguments that `vendor/state-machines/v0.306.0/lib/state_machines/macro_methods.rb` takes at run time. Found in review of trails#12141.

That PR also nested the reader's private helpers inside `readCall` and `machinesOf`. They were moved mostly unchanged, and `countTsInternalNames` does not count a nested function, so `internal` is 0 although there is about as much helper code as before. `readCall` is over 100 lines.

## Acceptance criteria

- [ ] `readCall` is not exported. It is local to `machinesOf`, or folded into it.
- [ ] A nested helper with one caller, or one that only renames an expression, is inlined or deleted.
- [ ] `packages/state-machines/parity/extra-surface-internal-mark.json` stays at 0, and no new `@noRailsEquivalent` receipt is added.
- [ ] `packages/activerecord-cli/test/type-virtualization/virtualize.trails.test.ts` and `pnpm test:types:virtualized` pass with no change to their expectations.
