---
title: "/push-test: put the answer helper back once trailmap is on the alpha with trails#11081, and delete the DEVIATIONS entry"
status: done
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#249
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Problem

trails#11081 (story `openapi-status-and-params-through-a-private-helper`)
teaches `trails-tsc-views openapi` to document a status passed to a private
render helper and params read over a literal list. trailmap#235 worked around
the gap in `app/controllers/push-tests-controller.ts` (`deliver`): every answer
is rendered inline with a literal status and each param is read by its literal
name, where the Rails twin keeps `answer(ok, message, status)`. The workaround
is commented there and recorded in `rails/DEVIATIONS.md` ("`PushTestsController#deliver`
renders each answer inline and reads params one by one").

## Acceptance

- After trailmap is on an alpha that contains trails#11081 (its own bump PR),
  `deliver` answers through a private `answer(ok, message, status)` helper and
  reads its params the way the Rails action does.
- `tmp/openapi.json` still documents the `/push-test` POST request body
  (`endpoint`, `p256dh`, `auth`, `delay`) and the 200, 410, 422, 502 and 503
  answers; `node scripts/openapi-schema-loss.mjs` reports nothing lost.
- The DEVIATIONS entry and the workaround comment are deleted.
