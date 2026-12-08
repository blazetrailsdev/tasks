---
title: "Port live props over ActionCable and ActiveJob"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-features
packages: ["inertia", "actioncable", "activejob"]
deps: ["inertia-controller", "inertia-test-helpers"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/live_prop.rb`, `prop_liveable.rb`, `live_broadcast.rb`, `live_broadcastable.rb`, `live_stream.rb`, `app/channels/inertia_rails/live_channel.rb`, `app/jobs/inertia_rails/live_broadcast_job.rb`. Owns `live_{prop,broadcast,channel,frameworks,stream}_spec.rb` (48).

## Acceptance criteria

- All five live spec files pass.
