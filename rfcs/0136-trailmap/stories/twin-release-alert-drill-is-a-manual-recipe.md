---
title: "The Rails twin's release-alert drill is a manual recipe; script it, and reset GIT_REV for both apps"
status: draft
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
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

`scripts/drill-release-alert.sh` drills the release-failure mail for the trails app only: `PROD_APP=trailmap` is fixed (line 25), and it pushes a TypeScript hub migration to a preview `trailmap-pr-<N>`. trailmap#243 proved the Rails twin's mail by hand, with the recipe now in `docs/deploy-rails.md` ("The drill"):

- build `<sha>` plus a raising `rails/db/hub_migrate/*_release_alert_drill.rb` with `git commit-tree`
- push it to `trailmap-rails`
- check the relay's `status=sent` and an unchanged `trailmap-rails.web.1` id
- reset `GIT_REV`, which dokku sets to the refused commit even though the git ref and the container stay put
- check that `schema_migrations` has no drill row

It is manual, so it will not be re-run when `bin/release`, the relay or the twin's networks change.

The twin cannot use a scratch app or a preview: on an empty hub `db:prepare` loads the schema and runs no migration, so the drill must run against a hub that is behind the code.

## Acceptance criteria

- `scripts/drill-release-alert.sh` (or a sibling) takes the app, so `--app trailmap-rails` runs the recipe above: a Ruby migration under `rails/db/hub_migrate`, the push, and the assertions.
- It restores `GIT_REV` to the deployed sha on exit, for both apps (the trails drill leaves it naming the refused commit too).
- It asserts afterwards that the hub has no `schema_migrations` row for the drill's version.
- It is run once against `trailmap-rails`, with the output in the PR.
