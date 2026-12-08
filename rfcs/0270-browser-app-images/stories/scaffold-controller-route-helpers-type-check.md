---
title: "Generated scaffold controller type-checks: route helpers are typed on controllers"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11255
claim: "2026-12-08T11:49:55Z"
assignee: "error-page-template-line-on-non-v8-stacks"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). Right after `generate scaffold Trail …`, the generated `app/controllers/trails-controller.ts` shows in the editor: `Line 52: Property 'trailsPath' does not exist on type 'TrailsController'`. Template: `packages/trailties/lib/generators/trails/scaffold-controller/templates/controller.ts.tt`; type-checker: `packages/website/playground/src/host/type-check.ts`, `packages/website/playground/src/host/model-types/`.

## Acceptance criteria

- [ ] Fresh scaffold output has zero diagnostics in the playground type-checker
- [ ] Route helpers (`trailsPath`, `trailPath`, …) are typed on controllers from `config/routes.ts`, not suppressed by editing the template
- [ ] A smoke/test step runs the scaffold generator and asserts no diagnostics
