---
title: "Scaffold controller status is not a colon-prefixed Symbol string"
status: closed
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: "FALSIFIED: the trails Rack status_code (packages/rack/lib/utils.ts:497) needs the leading colon: isSymbol(status) is how it tells a Symbol from an Integer-like string, which is the Symbol-vs-String control flow CLAUDE.md keeps the colon for; a bare string takes the to_i arm. Templates stay as written. Investigated in trails#11240."
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The generated controller renders `status: ":unprocessable_entity"` (`packages/trailties/lib/generators/trails/scaffold-controller/templates/controller.ts.tt`, `api_controller.ts.tt`) — a Ruby Symbol written as a colon-prefixed string. Per CLAUDE.md "A Ruby Symbol is a JS string", the colon is kept only where control flow distinguishes Symbol from String; a status name does not, so the value is `"unprocessable_entity"` (or the camel/kebab form `render` accepts). Check what `ActionController`'s status resolution (`Rack::Utils.status_code`) accepts in trails.

## Acceptance criteria

- [ ] Templates emit the status in the spelling the trails port defines for Rack status symbols, without a leading colon (unless the port's `status_code` requires it, in which case document that)
- [ ] Generator template tests updated
