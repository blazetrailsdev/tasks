---
title: "Redis::Distributed#initialize calls add_node with Rails' names"
status: blocked
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: 110
pr: trails#11433
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: "Operator decision: Distributed#addNode is typed void | Promise<void> (himport_prepare replay is async), so constructor-creates-no-promise reports the Rails call in the constructor even though the registry is empty there. Choose: allow a cast/receipt at that call, or keep it inlined and teach the call-args gate the pairing. See trails#11433 review, finding 5."
closed-reason: null
---

## Context

`packages/redis/lib/distributed.ts` `Distributed` constructor inlines `add_node`, because `addNode` returns `void | Promise<void>` and `blazetrails/constructor-creates-no-promise` reports any such call in a constructor. Rails: `vendor/redis/v6.1.1/lib/redis/distributed.rb:29` (`node_configs.each { |node_config| add_node(node_config) }`) and `:45-56` (`node = Redis.new(options)` ... `@ring.add_node node`).

The port names the loop variable `config` and the built `Redis` `nodeConfig`, because `parity:api:calls:args` pairs the inlined `@ring.add_node node` against the constructor's `add_node(node_config)` and wants the argument spelled `nodeConfig`.

## Acceptance criteria

- The constructor calls `addNode(nodeConfig)` as Rails does, with no promise created. Either `addNode` gets a synchronous arm the constructor can call with an empty registry, or the constructor's async part moves to `static async new` (RFC 0234).
- Or, if it stays inlined, the names follow Rails (`nodeConfig` for the config, `node` for the `Redis`) and the call-args gate pairs `ring.addNode(node)` with `add_node node` rather than with the constructor's `add_node(node_config)`.
