---
title: "openapi-jbuilder-cache-and-call-are-typed"
status: in-progress
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12208
claim: "2027-01-02T03:31:13Z"
assignee: "openapi-jbuilder-cache-and-call-are-typed"
blocked-by: null
closed-reason: null
---

## Context

`bin/trails openapi` in `examples/chat` (the Campfire port, RFC 0262) types none of its jbuilder response
bodies. It warns, for example:

    Messages::ByBotsController#index: json body is untyped (app/views/messages/by-bots/index.json.jbuilder)
    Messages::Boosts::ByBotsController#create: json body is untyped (app/views/messages/boosts/by-bots/show.json.jbuilder)
    Autocompletable::UsersController#index: json body is untyped (app/views/autocompletable/users/index.json.jbuilder)

The cause is `jbuilderShape` in `packages/trails-tsc/lib/plugins/openapi.ts`. Its `scope` walk handles
`keyFormatBang`, `deepFormatKeysBang`, `extractBang`, `partialBang`, `arrayBang`, `mergeBang` and plain keys,
then rejects everything else at `} else if (name.endsWith("Bang") || name === "call") { return false; }`.
One rejected statement makes the whole template, and every template that renders it as a partial, untyped.

Campfire's partials use two of the rejected calls:

- `json.cacheBang(message, async () => { ... })` wraps `app/views/messages/_message.json.jbuilder` and
  `app/views/users/_user.json.jbuilder`. Jbuilder's `cache!` (and `cache_if!`, `cache_root!`) yields its block
  and writes what the block builds, so its shape is the block's shape.
- `json.call(message, "id")` is `Jbuilder#call(object, *attributes)`, which with attribute names is
  `extract!` (jbuilder `lib/jbuilder.rb`, `call`). The plugin already types `extractBang` through `extracted()`.

## Acceptance criteria

- `cacheBang`, `cacheIfBang` and `cacheRootBang` with a block are typed as the shape of their block.
- `json.call(object, ...stringLiteralKeys)` is typed like `extractBang`; `json.call(collection, block)` stays
  rejected unless it is typed too.
- `bin/trails openapi` in `examples/chat` no longer warns "json body is untyped" for the three bot endpoints
  above, and their responses carry schemas built from `_message` and `_user`.
- A trails-tsc test covers each newly accepted call, and fails without the change.
