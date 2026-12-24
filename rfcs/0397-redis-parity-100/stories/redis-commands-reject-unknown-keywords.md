---
title: "redis: command methods raise on an unknown keyword"
status: in-progress
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11821
claim: "2026-12-24T20:44:33Z"
assignee: "redis-commands-reject-unknown-keywords"
blocked-by: null
closed-reason: null
---

## Context

Ruby raises `ArgumentError: unknown keyword: :bogus` when a redis-rb command method gets a keyword its signature does not declare. trails destructures the options object, so a misspelled or unsupported option is dropped and the command is sent without it. trails#11785 converged `sort` and `sortRo` (`packages/redis/lib/commands/keys.ts:258-268`); they are the only command methods that check.

Examples, all in `packages/redis/lib/commands/keys.ts`, against `vendor/redis/v6.1.1/lib/redis/commands/keys.rb`:

- `restore` (`keys.ts:149`) for `restore(key, ttl, serialized_value, replace: nil)` (`keys.rb:216`).
- `copy` (`keys.ts:232`) for `copy(source, destination, db: nil, replace: false)` (`keys.rb:352`).
- `scan` / `_scan` (`keys.ts:38`) for `_scan(command, cursor, args, match: nil, count: nil, type: nil, novalues: false, &block)` (`keys.rb:487`).

The same shape is in the other command modules under `packages/redis/lib/commands/` (arrays, bitmaps, hashes, lists, server, sets, sorted-sets, strings) and in `packages/redis/lib/distributed.ts`. Some Ruby signatures span several lines, so read each method and do not rely on a one-line grep.

Converged shape: a method whose Ruby signature declares keywords calls `rbGetKwargs(options, [...])` from `@blazetrails/ruby-compat/keyword-splat` with exactly those names, where Ruby binds them. A method that only forwards `**options` leaves the check to the method it calls. `migrate`, `flushall` and `flushdb` take a positional Hash in Ruby and must not raise.

Related: `redis-client-config-rejects-unknown-keywords` (0408) covers `Config` and `SentinelConfig` only.

## Acceptance criteria

- [ ] Every command method whose Ruby signature declares keywords raises `ArgumentError` with Ruby's message for an unknown one, on `Redis` and on `Distributed`.
- [ ] Methods that take a positional Hash in Ruby do not raise.
- [ ] Tests in `packages/redis/test/redis/commands.trails.test.ts` cover at least one method per command module and fail without the change.
- [ ] No parity baseline is widened.
