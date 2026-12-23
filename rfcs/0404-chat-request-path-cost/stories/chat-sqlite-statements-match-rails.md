---
title: "Chat's SQLite time: statements per request against Rails"
status: in-progress
updated: 2026-12-22
rfc: "0404-chat-request-path-cost"
cluster: database
packages: [activerecord, sqlite3, solid-cache]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11729
claim: "2026-12-22T23:33:24Z"
assignee: "chat-sqlite-statements-match-rails"
blocked-by: null
closed-reason: null
---

## Context

`SQLite3::Statement#step` is 12.7% of busy CPU, 9.3% of it the first row of each result, inside SQLite itself. `prepare` is 1.6%. That is native time Rails also spends, but nobody has compared the statements: an extra query, a missing index hint or a statement Rails keeps prepared would all show here.

Solid Cache's upsert is not preparable, since it carries its values as literals, so its re-preparation is the open ruling RFC 0271 records and is not decided here.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] The statements of one request of each kind in `http.js` (room page, before, after, post, search) are listed for trails and for Campfire on the Solid stack, with counts and SQL
- [ ] Each difference is fixed or filed with its Rails `file:line`
- [ ] If they match, the site is closed as native SQLite time, with the lists as evidence
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
