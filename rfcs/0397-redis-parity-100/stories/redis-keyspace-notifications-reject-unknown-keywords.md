---
title: "redis: keyspace notifications raise on an unknown keyword"
status: done
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11836
claim: "2026-12-25T01:44:37Z"
assignee: "redis-distributed-zset-store-splat-keys"
blocked-by: null
closed-reason: null
---

## Context

trails#11821 made the redis command methods raise `ArgumentError: unknown keyword: :bogus` for a keyword their Ruby signature does not declare. The keyspace-notifications API declares keywords in the same way and still drops an unknown one, so `manager.subscribeKeyspace("k", { bd: 3 })` silently subscribes on db 0.

Ruby under `vendor/redis/v6.1.1/lib/redis/`, trails under `packages/redis/lib/`:

| Ruby                                                                                                                                                                                                                                             | trails                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `keyspace_notifications.rb:25` `ParseError#initialize(channel:, payload:)`, `:45` `keyspace_notifications(error_handler:, reconnect_attempts:)`                                                                                                  | `keyspace-notifications.ts:11`, `:34`                               |
| `keyspace_notifications/channels.rb:32`, `:41`, `:51`, `:61`, `:74`, `:89` (`db: 0`)                                                                                                                                                             | `keyspace-notifications/channels.ts:21-55`                          |
| `keyspace_notifications/manager.rb:46` `initialize(redis:, error_handler:, reconnect_attempts:)`, `:156` `subscribe(*patterns, handler: nil)`, `:336`, `:343`, `:350`, `:357`, `:368`, `:376` (`subscribe_*`, `db: 0`), `:439` `close(timeout:)` | `keyspace-notifications/manager.ts:113`, `:143`, `:291-335`, `:374` |
| `keyspace_notifications/notification.rb:35` `Notification#initialize`                                                                                                                                                                            | `keyspace-notifications/notification.ts:33`                         |
| `keyspace_notifications/parser.rb:28` `parse(channel, payload, pattern: nil)`                                                                                                                                                                    | `keyspace-notifications/parser.ts:19`                               |

Converged shape, as in `packages/redis/lib/commands/`: keep the destructured parameter, add `...rest`, and call `rbGetKwargs(rest, [])` from `@blazetrails/ruby-compat/keyword-splat` as the first statement, with an `@inventedArm rbGetKwargs — PERMANENT` receipt. `subscribe` pops a trailing Hash, so it checks what is left after `handler`.

## Acceptance criteria

- [ ] Every method in the table raises `ArgumentError` with Ruby's message for an unknown keyword.
- [ ] Tests cover `keyspaceNotifications`, one `Channels` function, `Manager#subscribe`, one `Manager#subscribe*` method and `Parser.parse`, and fail without the change.
- [ ] No parity baseline is widened.
