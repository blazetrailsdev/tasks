---
title: "Kredis proxy log prints a hash passed to an undefined redis command as keywords"
status: in-progress
updated: 2026-12-29
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: 2
pr: trails#12035
claim: "2026-12-29T19:15:35Z"
assignee: "chat-live-app-check-on-redis"
blocked-by: null
closed-reason: null
---

## Context

`logMessage` (`examples/chat/packages/kredis/lib/types/proxy.ts`) splits a trailing hash into argument or keywords by `Function.length` and `SPLAT_COMMANDS`. A command the redis port does not define is in neither: the `methodMissing` trap answers a function of length 0. So `proxy.fooBar({ a: 1 })` logs `FOO_BAR k  {:a=>1}`, while the port sends `["foo_bar", "k", { a: 1 }]` (`packages/redis/lib/commands.ts`, `methodMissing`).

In Ruby `method_missing(command, *args)` is a plain splat (`vendor/redis/v6.1.1/lib/redis/commands.rb:418`), the same shape as `call` (`:382`), and `log_message` prints a braced hash in the argument list (`vendor/kredis/v1.8.0/lib/kredis/types/proxy.rb:48-53`). Found in review of trails#11980. The behaviour predates that PR.

## Converged shape

A command that only `methodMissing` answers logs a trailing hash as an argument, as `call` does in `SPLAT_COMMANDS`. Ruby's `foo(a: 1)` logs keywords, and JS cannot tell the two apart; `call` already settles that for the argument.

## Acceptance criteria

- [ ] `proxy.fooBar({ a: 1 })` logs `[{"a"=>1}]` in the argument list, with no keywords after it.
- [ ] Defined commands keep their log text, inside `multi` too.
- [ ] A test in `examples/chat/packages/kredis/test/kredis.trails.test.ts` fails on the old code.
