---
title: "The Rails twin refuses to serve production without its databases"
status: draft
updated: 2027-01-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trailmap#315. The trails app refuses to serve production without `TASKS_DATABASE` (`config/initializers/tasks-database.ts`) or `HUB_DATABASE_URL` (`config/initializers/hub-database.ts`). The Rails twin does neither: `RAILS_ENV=production` boots with both unset, `/up` is green, and the first query raises `ArgumentError: No database file specified`. dokku's healthcheck asks for `/up` (`rails/app.json`), so such a deploy would replace a working release.

`/up/ready` covers only half of it. It goes red for a missing `TASKS_DATABASE`, but `check_hub_migrations` (`rails/app/controllers/probes_controller.rb`) answers `{ ok: true, skipped: "HUB_DATABASE_URL is not set" }`, so a production twin with no hub reports ready.

The guards were left out of trailmap#315 because `scripts/smoke-twin-image.sh` boots the built image with no database on purpose. `rails/DEVIATIONS.md`, "Only trails refuses to serve without its databases", records this.

Rails' counterpart of the trails `server` block is `Rails.application.server` (`railties/lib/rails/application.rb:387`).

## Acceptance criteria

- `bin/rails server` in production exits with a message naming the variable when `TASKS_DATABASE` or `HUB_DATABASE_URL` is unset, and `bin/rails db:prepare` and `assets:precompile` still run without them.
- A test on the Rails side covers each refusal.
- `scripts/smoke-twin-image.sh` gives the image both databases, or proves the image another way, and still checks the lograge line and the routing error.
- The `rails/DEVIATIONS.md` entry is deleted, and the comment on `check_hub_migrations` is correct again.
