---
title: "Port Pagy's cross-cutting tests (api, configurable, method)"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-core
packages: ["pagy"]
deps: ["pagy-keynav", "pagy-calendar", "pagy-i18n", "pagy-nav-helpers", "pagy-console-and-sync"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11300
claim: "2026-12-09T18:18:55Z"
assignee: "pagy-cross-cutting-tests"
blocked-by: null
closed-reason: null
---

## Context

RFC §4. Tests whose examples reach across the gem: `api/{current,next}_test` (Offset, Countless, Keynav over the `Pet` model, Request), `modules/abilities/configurable_test` (`Pagy.sync`, `:i18n` delegation, `info_tag`) and `toolbox/paginators/method_test` (`pagy(:keyset)`, `pagy(:calendar)`). No lib code.

## Acceptance criteria

- `api/current_test` and `api/next_test` (20), `configurable_test` (12) and `method_test` (5) pass.
