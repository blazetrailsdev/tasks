---
title: "Generate form: readable fields label and a destroy action or no destroy mention"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The scaffold form labels the fields input with the Thor banner `field[:type][:index] field[:type][:index]` (`packages/trailties/lib/generators/active-record/model/model-generator.ts:25`, faithful to Rails — keep the banner, change the playground's form). Help text mentions `bin/trails destroy`, which the UI does not offer. Form: `packages/website/playground/src/host/generate.ts`.

## Acceptance criteria

- [ ] The playground form shows a readable label and an example placeholder (`title:string body:text published:boolean`); the generator's banner is unchanged
- [ ] Either a "Destroy" action (running the destroy command for the last generate) or the help text no longer mentions destroy
