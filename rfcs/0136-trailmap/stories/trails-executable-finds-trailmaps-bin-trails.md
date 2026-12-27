---
title: "trailmap: the trails executable runs the app's bin/trails"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Inside the app, `pnpm exec trails runner <file>` prints the help of `trails new` and exits 0, without running the file. `bin/trails runner <file>` runs it.

The `trails` executable looks for the app's `bin/trails` and runs it only if the file mentions `APP_PATH` or `ENGINE_PATH` (`AppLoader.execApp`, trails `packages/trailties/lib/app-loader.ts`, after Rails' `railties/lib/rails/app_loader.rb`). trails generates a `bin/trails` that sets `APP_PATH` itself (`packages/trailties/lib/generators/trails/app/templates/bin/trails.tt:5`). trailmap's is a wrapper that starts `tsx` on `bin/trails.ts`, and only that second file mentions `APP_PATH`, so the executable passes over it.

## Acceptance criteria

- [ ] `pnpm exec trails runner <file>` in the checkout runs the file, with a test that fails on the current `bin/trails`.
- [ ] `bin/trails` is the generated template, or a comment in it says why trailmap needs a wrapper.
- [ ] Signals still reach the server when `bin/trails server` is what a supervisor stops.
