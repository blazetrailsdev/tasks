---
title: "Port live props over ActionCable and ActiveJob"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia", "actioncable", "activejob", "activerecord"]
deps: ["inertia-prop-types", "inertia-renderer", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/live_prop.rb`, `live_broadcast.rb`, `live_broadcastable.rb`, `live_stream.rb`, `app/channels/inertia_rails/live_channel.rb`, `app/jobs/inertia_rails/live_broadcast_job.rb`, and the engine's `live_frameworks` and `live_broadcastable` initializers. `prop_liveable.rb` is owned by `inertia-prop-types`. Owns `live_{prop,broadcast,channel,frameworks,stream}_spec.rb` (48). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All five live spec files pass.
