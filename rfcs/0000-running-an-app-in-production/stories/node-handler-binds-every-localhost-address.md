---
title: "trails server listens on every address of localhost"
status: draft
updated: 2026-12-21
rfc: "0000-running-an-app-in-production"
cluster: server
packages: ["rackup", "trailties"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails server` in development binds `localhost` by default, as Rails does (`vendor/rails/v8.1.4.1/railties/lib/rails/commands/server/server_command.rb:221`, `default_host = environment == "development" ? "localhost" : "0.0.0.0"`). Rails serves through Puma, which binds every address `localhost` resolves to (both `127.0.0.1` and `::1`). trails serves through `Handler::Node`, whose `server.listen(options.Port ?? 8080, host, …)` (`packages/rackup/lib/handler/node.ts:281`) binds only the first address Node's resolver returns.

So a client that connects to the other address is refused. Seen on CI on 2026-12-21 (trails#11664): on a GitHub runner, `localhost` resolved to `::1`, and the ported `vendor/rails/v8.1.4.1/railties/test/engine/commands_test.rb` "server command broadcast logs", which requests `127.0.0.1` as Rails' does, got `ECONNREFUSED`. trails#11664 worked around it in the test by requesting `localhost` instead.

## Acceptance criteria

- With the default development host, `trails server` accepts connections on both `127.0.0.1` and `::1` wherever `localhost` resolves to both, as Puma does.
- `packages/trailties/test/engine/commands.test.ts`'s "server command broadcast logs" requests `http://127.0.0.1:<port>/`, as `commands_test.rb` does, and passes on CI.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `run` still makes one `listen` call for one host (`packages/rackup/lib/handler/node.ts:281`). The refusal was not reproduced: on the machine used, `localhost` resolves to `127.0.0.1` only.
