---
title: "View build pipeline ignores template handlers registered in initializers"
status: ready
updated: 2026-12-04
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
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

`vendor/rails/v8.0.5.2/railties/test/application/rendering_test.rb:47` "New formats and handlers are detected from initializers": a template handler registered in an initializer must be picked up for a template of that format. trails precompiles templates at build time (packages/actionview/CLAUDE.md, "Templates are precompiled"), so the build-time view pipeline must load the app's initializers (or the handler registry) before compiling.

## Acceptance criteria

- [ ] `trails-tsc-views build` honours handlers/formats registered in the app's initializers, or the test is parked `PERMANENT-SKIP:` citing a ratified CLAUDE.md section after operator ruling.
- [ ] The Rails test is ported.
