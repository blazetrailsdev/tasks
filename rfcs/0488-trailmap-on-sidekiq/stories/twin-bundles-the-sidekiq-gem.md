---
title: "The Rails twin bundles sidekiq 8.1.8 and Rack 3.2.8"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: install
packages: ["rack"]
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

**Repo:** trailmap (`rails/`).

## Context

The twin pins Rails 8.0.2, Rack 3.1.14 and `solid_queue` 1.1.3 (`rails/Gemfile:6`, `:9`, `:15`) on Ruby 3.3.11. Sidekiq 8.1.8 needs Ruby 3.2, Rack 3.2 and connection_pool 3.0 (`sidekiq.gemspec`). Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

`bundle lock` on a copy of the Gemfile with Rack 3.2.8 and sidekiq 8.1.8 resolved on Rails 8.0.2. The lockfile changed only Rack and added `redis-client` 0.32.0 and `sidekiq`. The app was not booted on it. Rack 3.2.8 is the version trails ports. The held commit `d9ca015f` used 3.2.4 and notes a deprecation warning for `:unprocessable_entity`, which `rails/app/controllers/mail_tests_controller.rb` uses.

Only the twin changes, because the TypeScript side installs its package in `trailmap-installs-the-private-sidekiq-package`.

## Acceptance criteria

- [ ] `rails/Gemfile` pins `rack` 3.2.8 and `sidekiq` 8.1.8, and the lockfile changes nothing unrelated.
- [ ] `bin/rails test`, rubocop, `smoke-twin-image.sh` and `script/tandem` pass, and no new deprecation warning is printed.
- [ ] No job uses Sidekiq yet, and the app boots with no `REDIS_URL`.
