---
title: "redis: typed Manager#subscribe* methods bind a handler or options after a skipped positional"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11861
claim: "2026-12-25T19:14:28Z"
assignee: "redis-manager-subscribe-skipped-positional-and-block"
blocked-by: null
closed-reason: null
---

## Context

`Manager`'s six typed `subscribe*` methods (`packages/redis/lib/keyspace-notifications/manager.ts`, `subscribeKeyspace` to `subscribeSubkeyspaceevent`) take `(key = "*", { db } = {}, handler = null)` by position only. Ruby tells the optional positional, the keyword and the block apart by syntax (`vendor/redis/v6.1.1/lib/redis/keyspace_notifications/manager.rb`):

- `:336` `def subscribe_keyspace(key = "*", db: 0, &handler)`
- `:343` `def subscribe_keyevent(event = "*", db: 0, &handler)`
- `:350` `def subscribe_subkeyspace(key = "*", db: 0, &handler)`
- `:357` `def subscribe_subkeyevent(event = "*", db: 0, &handler)`
- `:368` `def subscribe_subkeyspaceitem(key, subkey = "*", db: 0, &handler)`
- `:376` `def subscribe_subkeyspaceevent(event = "*", key = "*", db: 0, &handler)`

Measured on trails#11836, with `subscribe` spied:

| Call                                    | Result                                                                                 |
| --------------------------------------- | -------------------------------------------------------------------------------------- |
| `subscribeKeyspace("k", handler)`       | subscribes to `__keyspace@0__:k` with `handler: null`; the handler is silently dropped |
| `subscribeKeyspace({ db: 3 })`          | subscribes to `__keyspace@0__:[object Object]`                                         |
| `subscribeKeyspace({ db: 3 }, handler)` | same channel, handler dropped                                                          |
| `subscribeKeyspace(handler)`            | subscribes to `__keyspace@0__:() => {}`                                                |

The first is the form the gem's README uses (`vendor/redis/v6.1.1/README.md:509-510`, `manager.subscribe_keyspace("user:*") { |n| ... }`).

Converged shape, per CLAUDE.md "An optional positional before trailing options or a block": keep every Ruby parameter in its own slot with its default. At the top of each body, move a trailing function to `handler` and a plain object in a positional's slot to the options, then run `rbGetKwargs(rest, [])` and the existing `this.subscribe(...)` line. The move-across lives in these six methods, not in a shared helper.

## Acceptance criteria

- [ ] For each of the six methods, the handler and `{ db }` bind correctly when the optional positionals, the options or both are skipped.
- [ ] The current full-position calls keep working, and an unknown keyword still raises `ArgumentError`.
- [ ] Trails-only tests cover the four calls in the table and fail without the change.
- [ ] No parity baseline is widened.
