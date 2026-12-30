---
title: "Hub and Stats connect through connectsTo, as the Rails twin does"
status: done
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps: ["connects-to-is-synchronous-and-callable-from-a-class-body"]
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#309
claim: "2026-12-29T20:45:12Z"
assignee: "hub-and-stats-connect-through-connects-to"
blocked-by: null
closed-reason: null
---

## Context

`app/models/hub.ts:19-25` and `app/models/stats.ts:13` establish their connections by hand, from `config/initializers/*-database.ts`, instead of `connectsTo` as the Rails twin does. Ruby:

- `rails/app/models/hub.rb:10` `connects_to database: { writing: :hub }`
- `rails/app/models/stats.rb:7` `connects_to database: { writing: :stats, reading: :stats }`

The comment in hub.ts gives the reason: `connectsTo` raised `AdapterNotSpecified` because only the `trails db` commands registered `Base.configurations`. On trails main that is no longer true. `packages/trailties/src/trailties/active-record.ts:248-256` (`active_record.initialize_database`) sets `Base.configurations(await databaseConfiguration())` at boot, as Rails' `activerecord/lib/active_record/railtie.rb:256-262` does.

`connectsTo` stays async in trails, so a class body cannot call it. `connects-to-is-synchronous-and-callable-from-a-class-body` asked for a synchronous one and was closed `PERMANENT:` on 2026-12-29: an adapter file is loaded by an awaited step (trails `packages/activerecord/CLAUDE.md`). The spelling is `await Hub.connectsTo(...)` after the class body.

## Acceptance criteria

- `hub.ts` and `stats.ts` each `await` `connectsTo` right after the class body, with the twin's `database` arguments. No promise is left unawaited.
- The hand-written establishConnection initializers for hub and stats are deleted.
- The hub.ts / stats.ts comments describing the workaround are removed.
- The pages that read hub and stats data still render. Include screenshots per CLAUDE.md.
