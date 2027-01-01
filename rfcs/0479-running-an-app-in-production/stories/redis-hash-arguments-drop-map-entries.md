---
title: "redis: hset, hsetex and the mapped_* writers send the pairs of a Map or Hash"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

Five redis writers mishandle a `Map`. Observed on a `PipelinedConnection` with `new Map([["f", "v"]])`:

- `hset` (`packages/redis/lib/commands/hashes.ts:41`) and `hsetex` (`:165`) test only `rbObjIsKindOf(attrs[0], Hash)`, which a `Map` fails, so the `Map` object itself is sent as one argument: `["hset", "h", <Map>]` and `["hsetex", "h", "FIELDS", 0, <Map>]`.
- `mappedHmset` (`hashes.ts:56`), `mappedMset` and `mappedMsetnx` (`packages/redis/lib/commands/strings.ts:226`, `:234`) read it with `Object.entries`, which answers `[]`, so no pairs are sent.

The gem calls `Hash#flatten`, which works for any Hash: `vendor/redis/v6.1.1/lib/redis/commands/hashes.rb:23` (`hset`), `:66` (`mapped_hmset`), `:240` (`hsetex`), and `vendor/redis/v6.1.1/lib/redis/commands/strings.rb:307` (`mapped_mset`), `:335` (`mapped_msetnx`).

`Arrays.armset` (`packages/redis/lib/commands/arrays.ts:37`) and `Streams.xadd` (`packages/redis/lib/commands/streams.ts`) already branch on `instanceof Map`; trails#11944 fixed `xadd`.

## Acceptance criteria

- `hset`, `hsetex`, `mappedHmset`, `mappedMset` and `mappedMsetnx` send the pairs of a `Map` and of a ruby-compat `Hash`, as the gem's `Hash#flatten` does.
- A plain object argument sends the same command as before.
- A `*.trails.test.ts` case for each method fails before the change.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran for `hset`, `mappedHmset`, `mappedMset` and `mappedMsetnx` with `new Map([["f", "v"]])`. `hset` sends the `Map` object itself. The other three send the key, if any, and an empty list. `hsetex` was read, and has the same line as `hset`.
