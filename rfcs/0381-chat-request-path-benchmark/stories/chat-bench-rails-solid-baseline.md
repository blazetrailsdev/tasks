---
title: "Chat bench: upstream Campfire on the Solid stack as the Rails baseline"
status: draft
updated: 2026-12-15
rfc: "0381-chat-request-path-benchmark"
cluster: baseline
packages: [examples, scripts]
deps: [chat-bench-http-workload]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Upstream v1.5.13 (`vendor/campfire/v1.5.13`) uses Redis for Action Cable and the
cache, and Resque for jobs. The port uses Solid Cable, Solid Cache and Solid
Queue. The operator ruled on 2026-12-13 that the baseline is upstream moved to
the Solid stack. On 2026-12-15 the operator also ruled that the baseline runs the
Rails version trails targets, 8.1.4.1 (`vendor/rails/v8.1.4.1`). Upstream's Gemfile
tracks Rails `main`, locked at `8b06b0eb`, and Campfire calls 8.2 APIs that
8.1.4.1 lacks: at least `has_json` (`app/models/account.rb`), which trails ported
from `vendor/rails-main/8b06b0eb…/activemodel/lib/active_model/schematized_json.rb`.

## Acceptance criteria

- [ ] A checked-in patch against v1.5.13 changes only the Gemfile, its lock, the cable, cache, queue and database configuration, the Solid gems' schema files, and the backports below; it changes nothing under `app/`
- [ ] The Gemfile pins `rails` to 8.1.4.1, and the lock resolves every Rails gem to 8.1.4.1
- [ ] Each 8.2 API that Campfire calls and 8.1.4.1 lacks is found by booting the app and running the smoke check, and is backported from Rails `8b06b0eb` under `lib/`, unchanged, with its source `file:line`
- [ ] The backports match what trails has ported from `vendor/rails-main`; an API that one side backports and the other does not is recorded in the story's PR
- [ ] Other gems that upstream pins to a git branch (propshaft, importmap-rails, turbo-rails, surfguard) are pinned to fixed revisions that work with Rails 8.1.4.1
- [ ] Solid settings (polling interval, cache size, worker threads) match `examples/chat`'s
- [ ] Install, build and start scripts apply the patch to a clean checkout, and fail if it does not apply
- [ ] Ruby runs with YJIT, Puma with one process, and its thread count is documented
- [ ] The baseline starts from the same seed as trails; a difference in schema or cookie signing is fixed in trails or recorded, not hidden by a second seed
- [ ] The smoke check and the HTTP mix pass unchanged against it
- [ ] Reports name it "Campfire on the Solid stack", with the Ruby version and the Rails version (8.1.4.1)
