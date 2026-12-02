---
title: "rails/: 17 rubocop offenses on main, and CI never runs rubocop"
status: draft
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails/bin/rubocop` on main (b4faa18, 2026-12-02) reports 17 offenses, 9
autocorrectable, in files trailmap#233 did not touch:

- `rails/lib/ringo_core.rb` (10)
- `rails/app/helpers/application_helper.rb` (2)
- `rails/test/controllers/sessions_controller_test.rb` (2)
- `rails/test/models/pure_helpers_test.rb` (2)
- `rails/db/seeds.rb` (1)

`.github/workflows/ci.yml`'s `rails` job runs `bin/rails test` only (line 649),
so nothing stops a new offense landing. `rails/` is meant to be written the way
Rails wants it written (CLAUDE.md, "Idiomatic on each side"), and rubocop-rails-omakase
is how that is checked.

## Acceptance criteria

- `rails/bin/rubocop` reports no offenses on main.
- The CI `rails` job runs `bin/rubocop` and fails on an offense.
