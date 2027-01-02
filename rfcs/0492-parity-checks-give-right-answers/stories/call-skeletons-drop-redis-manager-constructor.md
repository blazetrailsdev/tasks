---
title: "parity: call skeletons drop the redis keyspace Manager constructor"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity", "redis"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --calls` writes no `call-skeletons.json` row for the constructor in `packages/redis/lib/keyspace-notifications/manager.ts`, though it writes one for `subscribe`, `close` and the file's other methods. Its counterpart is `Manager#initialize` (`vendor/redis/v6.1.1/lib/redis/keyspace_notifications/manager.rb:46`). `ParseError`'s and `Notification`'s constructors in the same package are compared.

So the constructor's arms and calls are never held to Ruby's, and a correct `@inventedArm rbGetKwargs — PERMANENT` on it is rejected as `(declaration not compared)` (`packages/parity/lib/api-compare/lint-arm-throws.ts:99`). trails#11836 had to ship the constructor's `rbGetKwargs` call without the receipt its siblings carry.

The cause is not diagnosed. The row is written only under the guard at `packages/parity/lib/api-compare/compare.ts:6227` (`rubySkeleton !== undefined`, exactly one TS skeleton, `!skeletonIsAnotherOwners(...)`). The file also declares `class Registration extends Struct.new("handler", "failed")`, so check first whether `constructor` resolves to more than one owner.

## Acceptance criteria

- [ ] The reason the pair is dropped is found, and `call-skeletons.json` has a row for `keyspace-notifications/manager.ts` `constructor`.
- [ ] Other constructors dropped for the same reason are compared too, and any arm this surfaces is converged or filed.
- [ ] The constructor carries `@inventedArm rbGetKwargs — PERMANENT` and `parity comparison --package redis --only=arm-throws` passes.
- [ ] A parity test covers the dropped shape. No mark is raised.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:api --package redis --calls` writes a skeleton row for the other methods of `keyspace-notifications/manager.ts`, and none for its constructor.
