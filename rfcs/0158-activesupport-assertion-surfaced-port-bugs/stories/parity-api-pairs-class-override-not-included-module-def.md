---
title: "parity:api pairs a class override with its own def, not an included module's"
status: in-progress
updated: 2026-12-10
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11328
claim: "2026-12-10T16:09:33Z"
assignee: "parity-api-pairs-class-override-not-included-module-def"
blocked-by: null
closed-reason: null
---

## Context

`Redis#himport_prepare`, `#himport_set`, `#himport_discard` and
`#himport_discard_all` (`vendor/redis/v6.1.1/lib/redis.rb:185-222`) override the
`Redis::Commands::Hashes` methods of the same names
(`vendor/redis/v6.1.1/lib/redis/commands/hashes.rb:591-640`) and reach them
through `super`. The port keeps both: `packages/redis/lib/redis.ts`
(`Redis#himportPrepare` &c., calling `rbCallSuper`) and
`packages/redis/lib/commands/hashes.ts`.

`parity:api` pairs the TS `Redis#himportPrepare` with the module body
(`rubyFile: commands.rb`) instead of `redis.rb`'s override. So
`parity:api:calls` reports `send_command` missing on all four (receipted
`@missingRailsCall send_command — PERMANENT`), and `parity:api:arms:throws`
counts the module's `raise ArgumentError, "fields must not be empty"` as a
dropped raise in `redis.ts` (the redis arm-throw mark carries it as 1 for
`redis.ts`).

## Acceptance criteria

- `parity:api` pairs a class's own override with the class's `.rb` def, not
  with a same-named method of a module the class includes.
- The four `@missingRailsCall send_command` receipts in `packages/redis/lib/redis.ts`
  are deleted, and the redis arm-throw mark for `redis.ts` is tightened to 0.
