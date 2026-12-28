---
title: "Kredis proxy log prints a command's hash value as keywords (xadd, jsonSet, vsetattr)"
status: in-progress
updated: 2026-12-28
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 2
pr: trails#11980
claim: "2026-12-28T14:39:05Z"
assignee: "playground-boots-an-app-with-a-declaration-file"
blocked-by: null
closed-reason: null
---

## Context

`Kredis::Types::Proxy#method_missing` receives `*args, **kwargs` already separated by Ruby, and `log_message` prints each half on its own (`vendor/kredis/v1.8.0/lib/kredis/types/proxy.rb:35-41`, `:48-53`). A braced hash is an argument, so `proxy.xadd({ "a" => 1 })` logs `XADD key [{"a"=>1}]`.

`logMessage` in `examples/chat/packages/kredis/lib/types/proxy.ts:99-103` has only position to go by. It treats a trailing plain object as keywords through `extractOptionsBang`, except for the hand-kept `HASH_COMMANDS = ["hset", "hsetex", "mappedHmset"]` (`proxy.ts:21`), and those only when the hash is the lone argument.

The list was complete when trails#11957 was written. trails#11944 has since added commands whose last positional can be a hash, and the proxy forwards them all:

- `xadd(key, entry, approximate: nil, …)`: `vendor/redis/v6.1.1/lib/redis/commands/streams.rb:63`, `packages/redis/lib/commands/streams.ts:60`
- `json_set(key, path, value, nx: false, …)`: `vendor/redis/v6.1.1/lib/redis/commands/modules/json.rb:99`, `packages/redis/lib/commands/modules/json.ts:48`
- `json_merge(key, path, value, raw: false)`: `modules/json.rb:267`, `modules/json.ts:154`
- `json_arrappend`, `json_arrindex`, `json_arrinsert`: `modules/json.rb:287`, `:306`, `:332`; `modules/json.ts:166`, `:181`, `:203`
- `vsetattr(key, element, attributes)`: `vendor/redis/v6.1.1/lib/redis/commands/vector_sets.rb:369`, `packages/redis/lib/commands/vector-sets.ts:257`

For each, the log prints the value hash as symbol-keyed keywords (`{:a=>1}`) outside the argument list, and drops its blank members. Only the log text is wrong: `methodMissing` forwards the arguments to redis unchanged.

Found by reading the code on main after trails#11957 merged; not reproduced by a run.

## Converged shape

`logMessage` splits arguments from keywords where the redis command does. A position count per command does it: an object at or before the command's last required positional is an argument, and one after it is keywords. `jsonArrappend` takes a splat, so read how the redis port tells its values from its options and follow that. Prefer a rule that a newly ported command cannot silently miss over a longer hand-kept list.

## Acceptance criteria

- [ ] `proxy.xadd({ a: "1" })`, `proxy.jsonSet("$", { a: 1 })`, `proxy.jsonMerge("$", { a: 1 })` and `proxy.vsetattr("el", { a: 1 })` log the hash inside the argument list, as `proxy.rb:48-53` does.
- [ ] `proxy.xadd({ a: "1" }, { maxlen: 5 })` logs the entry as an argument and `maxlen` as a keyword.
- [ ] The `jsonArr*` commands split the way the redis port splits them.
- [ ] `hset`, `hsetex` and `mappedHmset` keep their current log text.
- [ ] Tests in `examples/chat/packages/kredis/test/kredis.trails.test.ts` fail on the old code.
- [ ] kredis stays at 100% in `parity:api` and `parity:test`, with every mark at 0.
