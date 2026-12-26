---
title: "docs/deploy.md: the stats schema check runs as written"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`docs/deploy.md:1003-1008` compares `stats.db` with the schema by running `pnpm exec trails db:prepare`. That prints the `trails new` help and exits 0, so no scratch database is prepared. The app's own command is `bin/trails`, as in the `Procfile`.

With `bin/trails` the recipe then fails under `TRAILS_ENV=production`: `Missing secret_key_base for 'production' environment`. It also needs a throwaway `SECRET_KEY_BASE`.

Found on 2026-12-26 while testing a stats migration on a copy of `stats-job.db`.

## Acceptance criteria

- [ ] The recipe uses `bin/trails` and sets a throwaway `SECRET_KEY_BASE`.
- [ ] Followed from a clean checkout, it creates the scratch database and prints the column diff.
- [ ] `docs/deploy.md:243` names `bin/trails` too.
