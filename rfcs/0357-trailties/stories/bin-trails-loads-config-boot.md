---
title: "bin/trails loads config/boot as bin/rails does"
status: done
updated: 2026-12-17
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11524
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `bin/rails` loads `config/boot` before `rails/commands`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/bin/rails.tt:1-4`):
`APP_PATH = ...; require_relative "../config/boot"; require "rails/commands"`.
trails' `packages/trailties/lib/generators/trails/app/templates/bin/trails.tt`
sets the app path and imports `@blazetrails/trailties/commands` without
importing `config/boot`, although the generator writes `config/boot.ts`.
`bin/ci.tt` was converged to load boot first in trails#11499.

## Acceptance criteria

- `bin/trails.tt` imports `../config/boot` (resolving `.ts` or `.js`, as
  `bin/ci.tt` does) between setting the app path and importing the commands,
  in Rails' order.
- A generated app's `bin/trails` still runs `trails --version` and a generator.
