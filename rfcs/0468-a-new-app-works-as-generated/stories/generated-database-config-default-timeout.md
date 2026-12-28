---
title: "Generated database.ts: carry Rails' default: block keys (timeout: 5000)"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:12Z"
assignee: "generated-database-config-default-timeout"
blocked-by: null
closed-reason: null
---

## Context

Rails' generated database configs set `timeout: 5000` in the `default:` block
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/app/templates/config/databases/sqlite3.yml.tt:10`;
mysql and postgresql templates likewise carry their `default:` keys). trails'
`packages/trailties/lib/generators/trails/app/templates/config/databases/sqlite3.yml.tt`
has no `timeout` on any entry. trails#10896 added `pool:` to every entry, since the `.ts` form has no
YAML `default:` anchor; `timeout` was already missing before that PR.

## Acceptance criteria

- [ ] Every sqlite3 entry in the generated `config/database.ts` carries `timeout: 5000`, as `sqlite3.yml.tt:10` has.
- [ ] mysql/postgresql templates checked against their Rails `default:` blocks, and any missing key is added.
- [ ] A generator test asserts the key.
