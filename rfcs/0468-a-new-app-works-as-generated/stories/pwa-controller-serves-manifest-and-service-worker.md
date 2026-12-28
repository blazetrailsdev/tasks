---
title: "Port Rails::PwaController: manifest and service-worker routes"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:16Z"
assignee: "pwa-controller-serves-manifest-and-service-worker"
blocked-by: null
closed-reason: null
---

## Context

Rails 8 generates `get "manifest" => "rails/pwa#manifest", as: :pwa_manifest` and `get "service-worker" => "rails/pwa#service_worker"`, served by `Rails::PwaController` (`railties/lib/rails/pwa_controller.rb`) from `app/views/pwa/`. trails has no `PwaController`, so trailmap (trailmap#248) serves both as static files in `public/`, and its Rails twin does the same to match.

## Acceptance criteria

- trailties exports a `PwaController` with `manifest` and `serviceWorker`, rendering `app/views/pwa/manifest.json` and `service-worker.js`, with Rails' tests ported verbatim.
- `trails new` emits the routes and views as Rails' generator does.
