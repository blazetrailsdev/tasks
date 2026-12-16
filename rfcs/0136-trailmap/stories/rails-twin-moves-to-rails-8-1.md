---
title: "rails-twin-moves-to-rails-8-1"
status: draft
updated: 2026-12-16
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (`rails/`, `CLAUDE.md`, `rails/CLAUDE.md`, `rails/DEVIATIONS.md`).

## Context

trailmap#277 bumped the trails app to `@blazetrails/*` 0.1.0-alpha0.14, which ports Rails 8.1.4.1 (`trails/vendor/rails/RAILS_VERSION`). `rails/Gemfile` is still on Rails 8.0.2. These now say a version trails no longer ports:

- CLAUDE.md:140: "`rails/` is trailmap written in Rails 8.0.2, the version trails ports".
- rails/CLAUDE.md:9.
- rails/DEVIATIONS.md:7: "**trails**: trails behaves differently from Rails 8.0.2".

  8.1 changes behaviour the twins must agree on, for example:

- `text/markdown` registered as `:md` (`actionpack/lib/action_dispatch/http/mime_types.rb:16`), with a format taken from a path's extension under `format: false`.
- Per-worker test databases named `<db>_<n>` (`activerecord/lib/active_record/test_databases.rb`).

The twin only proves "same outputs" while both sides run the same Rails version.

## Acceptance criteria

- `rails/Gemfile` moves to Rails 8.1.4.1 (with `bundle update rails`, and `bin/rails app:update` reviewed), in its own PR.
- `bin/rails test`, rubocop and `script/tandem` pass, and any new difference is listed in DEVIATIONS.md.
- CLAUDE.md, rails/CLAUDE.md and DEVIATIONS.md name 8.1.4.1, the version trails ports.
