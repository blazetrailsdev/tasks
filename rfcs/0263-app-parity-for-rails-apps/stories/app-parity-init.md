---
title: "trails parity init: write parity.config.ts for an existing Rails app"
status: in-progress
updated: 2026-12-25
rfc: "0263-app-parity-for-rails-apps"
cluster: parity-app-core
packages: [app-parity]
deps: [app-parity-package]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11867
claim: "2026-12-25T23:14:32Z"
assignee: "app-parity-init"
blocked-by: null
closed-reason: null
---

## Context

A user with a Rails app and an empty or partial trails port needs a config before anything runs.

## Acceptance criteria

- [ ] `trails parity init --rails <path>` detects `db/schema.rb` vs `structure.sql`, `Gemfile.lock`, `app/`, `lib/`, `test/` vs `spec/`, and writes `parity.config.ts` with the surfaces that apply (`schema` is left off for a `structure.sql` app).
- [ ] Re-running does not overwrite an edited config without `--force`.
- [ ] `spec/` (RSpec) is detected and the tests surface is disabled with a note pointing to the open question in the RFC.
