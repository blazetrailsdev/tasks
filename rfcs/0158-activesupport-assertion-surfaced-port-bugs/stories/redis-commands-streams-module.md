---
title: "redis-commands-streams-module"
status: draft
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Redis::Commands` (`vendor/redis/v6.1.1/lib/redis/commands.rb:27-47`) includes `Streams`, which `@blazetrails/redis` does not port. Split out of `redis-commands-unported-modules`, which is several PRs of work.

- Ruby: `vendor/redis/v6.1.1/lib/redis/commands/streams.rb`; `HashifyStreams`, `HashifyStreamEntries`, `HashifyStreamAutoclaim`, `HashifyStreamAutoclaimJustId`, `HashifyStreamPendings` and `HashifyStreamPendingDetails` in `commands.rb`.
- `Distributed` defines no stream command.
- Tests: `test/redis/commands_on_streams_test.rb`, `test/lint/streams.rb` (large: split the tests into a second story if the port fills a PR).

The ported siblings show the shape: an object of `this: CommandHost` functions in `packages/redis/lib/commands/*.ts`, included in `packages/redis/lib/commands.ts`, with reply lambdas read off `TopLevel.Redis!.Commands`. ioredis answers a RESP3 map as a flat Array.

## Acceptance criteria

- Each method is ported at its Rails name and path, line for line, with the reply lambdas of `commands.rb` it uses, and the module is included in `Commands` in Rails' order.
- `Redis::Distributed` (`packages/redis/lib/distributed.ts`) gains the matching delegations, in Ruby order.
- The gem tests are ported under their Rails names.
