---
title: "Port Rails::PwaController: manifest and service-worker routes"
status: draft
updated: 2026-12-05
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails 8 generates `get "manifest" => "rails/pwa#manifest", as: :pwa_manifest` and `get "service-worker" => "rails/pwa#service_worker"`, served by `Rails::PwaController` (`railties/lib/rails/pwa_controller.rb`) from `app/views/pwa/`. trails has no `PwaController`, so trailmap (trailmap#248) serves both as static files in `public/`, and its Rails twin does the same to match.

## Acceptance criteria

- trailties exports a `PwaController` with `manifest` and `serviceWorker`, rendering `app/views/pwa/manifest.json` and `service-worker.js`, with Rails' tests ported verbatim.
- `trails new` emits the routes and views as Rails' generator does.
