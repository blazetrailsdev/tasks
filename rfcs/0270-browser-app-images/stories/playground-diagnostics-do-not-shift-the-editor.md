---
title: "TypeScript diagnostics do not push the editor's lines down"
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

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). When a TypeScript diagnostic appears, a multi-line banner is inserted above the code and shifts every line down, so clicks land on the wrong line. Code: `packages/website/playground/src/host/type-check.ts`, `editor.ts`.

## Acceptance criteria

- [ ] Diagnostics show as inline squiggles/markers
- [ ] Any summary is a fixed-height or collapsible problems strip that never moves the editor's lines
