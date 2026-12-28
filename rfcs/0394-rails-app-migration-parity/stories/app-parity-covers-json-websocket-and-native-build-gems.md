---
title: "List json, base64, websocket and native-build gems as not needed"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

`packages/app-parity/lib/gem-not-needed.json` has no entry for six gems that trails already covers or that only build native Ruby extensions, so an app's `deps` surface counts them against it and `trails-parity plan gems` (trails#11936) tells the user to port them. On trailmap's `rails/Gemfile.lock` they are most of the ranking:

- `json`, `base64`: Ruby's own libraries, ported in `packages/ruby-compat/lib/json.ts` and `packages/ruby-compat/lib/base64.ts`. `benchmark` is already listed this way.
- `websocket-driver`, `websocket-extensions`: Action Cable uses the npm `websocket-driver` package (`packages/actioncable/lib/connection/client-socket.ts`, `packages/actioncable/package.json`).
- `rb_sys`, `rake-compiler-dock`: they build Rust and C extensions of Ruby gems, and have no use in a trails app. `wasmtime` requires `rb_sys`, so both are ranked before it.

## Acceptance criteria

- [ ] `gem-not-needed.json` lists the six gems, each with its `reason`, and `use` where a package does the job.
- [ ] `plan gems` on trailmap's Rails app ranks `wasmtime` alone, with none of the six.
- [ ] The `json` rows of `packages/app-parity/test/gem-order.test.ts` (the default-gem case) still cover a gem whose constants Ruby itself defines, through `localPackages` or another such gem.
