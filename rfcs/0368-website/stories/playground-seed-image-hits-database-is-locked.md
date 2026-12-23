---
title: "playground-seed-image-hits-database-is-locked"
status: in-progress
updated: 2026-12-23
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11766
claim: "2026-12-23T19:41:04Z"
assignee: "playground-seed-image-hits-database-is-locked"
blocked-by: null
closed-reason: null
---

## Context

The `Build website preview` job failed once in its "Build playground" step on trails#11717, whose diff does not
touch SQLite, Active Record or the website (run 51139470027, job 157931031231, commit `82d15e48f4`):

```text
[trails-starter-images] node '.../packages/website/playground/scripts/seed-image.ts' '.../examples/chat/.trails-image-Bkfmcu/' failed:
SQLite3::BusyException: database is locked
    at RealTransaction.materializeBang (activerecord/dist/connection-adapters/abstract/transaction.js:538)
    at SQLite3Adapter.beginDbTransaction (activerecord/lib/connection-adapters/sqlite3/database-statements.ts:67)
```

`packages/website/playground/scripts/images.ts:103-108` runs `seed-image.ts` with
`DATABASE_URL=sqlite3:/tmp/trails-image-XXXX/chat.sqlite`, so the config is a `UrlConfig` of `adapter` and
`database` only, with no `timeout`. The database is in its own temporary directory, so the lock is probably held
by another connection of the seeding process itself (`DatabaseTasks.prepareAll`, or a job or callback the seeds
start). That is not confirmed. The failure was seen once, and the same workflow passed on other PRs that day.

## Acceptance criteria

- [ ] The connection that holds the lock while `seed-image.ts` opens its transaction is identified.
- [ ] The seed run cannot hit `database is locked`: the second writer is awaited or removed, or the URL carries
      the `timeout` the example's `config/database` uses. No retry of the build step.
- [ ] The starter images build repeatedly without the error.
