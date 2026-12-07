---
title: "Generate dialog: main generators first, real descriptions, keyboard choice"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The generate dialog lists ~40 entries: internal sub-generators (`test-unit:*`, `tse:*`, `active-record:*`) sit beside the main ones; model, job, mailer, resource-route have placeholder descriptions ("Create trails files for model generator."); `task` still says "Rake task"; `devcontainer` and `benchmark` mean little in a browser. Searching then requires a click: Enter / arrow keys don't pick a match, and the last generator isn't remembered. Dialog: `packages/website/playground/src/host/generate.ts` (built by `playground-generate-modal-browses-generators`). Rails hides namespaced generators in `bin/rails generate` help via `Rails::Generators.hidden_namespaces` / `sorted_groups` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators.rb`) — follow that rather than inventing a list.

## Acceptance criteria

- [ ] Main generators first; hidden namespaces (per `hidden_namespaces`) grouped/collapsed; browser-meaningless ones hidden
- [ ] Placeholder descriptions fixed at the generator source (USAGE/desc), not overridden in the playground
- [ ] Enter picks the first match, arrow keys move the selection; the last-used generator is preselected
