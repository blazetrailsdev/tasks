---
title: "engine-views-resolve-source-not-dist"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "engine-views-resolve-source-not-dist"
blocked-by: null
closed-reason: null
---

## Context

A package-shipped engine's `app/views` path resolves under its package root (Engine.findRoot), i.e. the
source `packages/<pkg>/app/views`, while `build:templates` compiles views in place under
`dist/app/views`, writing `dist/.trails/views/...`. ActionView then looks the compiled template up at
`<root>/.trails/views/...` (packages/actionview/lib/template.ts:84) and raises LoadError. Turbo hit this for
`layouts/turbo_rails/frame` (fixed in the chatter example PR by pointing turbo's `app/views` path at
`import.meta.dirname`, as its `app/helpers` already was). actiontext, actionmailbox and activestorage do the
same build and add no `app/views` path (their engine.ts), so their views likely fail the same way.

## Acceptance criteria

- Each engine that ships views renders one from a booted app that imports the package's dist.
- One mechanism, not a per-engine override, if the root/`.trails` mapping is the defect.
