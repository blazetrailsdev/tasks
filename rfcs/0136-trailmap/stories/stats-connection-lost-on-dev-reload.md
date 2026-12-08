---
title: "trailmap: the stats connection is lost after a development code reload"
status: in-progress
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#261
claim: "2026-12-08T14:24:08Z"
assignee: "ringo-release-runner"
blocked-by: null
closed-reason: null
---

## Context

`config/initializers/stats-database.ts` calls `Stats.establishConnection` on
the autoloaded `Stats` class once, at boot. In development, a code reload
replaces `Stats` and its subclasses with fresh classes that never had a
connection, so they fall through to the task database. After any edit,
`/packages` says "STATS_DB has no package_meta table" and `/releases` loses
its PRs and shas ("no such table: pull_requests"), although the file has both.
Production does not reload, so it is a development-only fault. Found while
building `/releases` (story `trailmap-releases-dashboard`).

Rails' answer is to declare the connection in the class body
(`connects_to`, or `establish_connection` there), so the reloaded class
carries it, or to re-establish in a `to_prepare` block.

## Acceptance

- After a development reload, `Stats` subclasses still read `STATS_DB`.
- A test reloads (or re-evaluates) the models and reads through `Stats`.
- If the fix needs framework support (`connects_to` on an abstract class, or
  `to_prepare`), that is fixed in trails first.
