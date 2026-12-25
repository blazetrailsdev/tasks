---
title: "Rack::Profiler copies env with rbObjClone"
status: draft
updated: 2026-12-25
rfc: "0335-rack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Rack::Profiler` copies the Rack env before it reads the request, with
`Rack::Request.new(env.clone)`, in two places:

- rack-contrib v2.5.0 `lib/rack/contrib/profiler.rb:55` (`profiling?`)
- rack-contrib v2.5.0 `lib/rack/contrib/profiler.rb:90` (`profile`)

The port open-codes that copy as `new Request({ ...env })`:

- `packages/rack-contrib/lib/contrib/profiler.ts:75` (`isProfiling`)
- `packages/rack-contrib/lib/contrib/profiler.ts:112` (`profile`)

CLAUDE.md, "Fidelity is the job", settles `obj.clone` as `rbObjClone(obj)` from
`@blazetrails/ruby-compat`, never an open-coded copy at the call site. Found in
review of trails#11844.

## Acceptance criteria

- Both sites read `new Request(rbObjClone(env))`, with no `{ ...env }` left in
  `packages/rack-contrib/lib/contrib/profiler.ts`.
- `packages/rack-contrib/test/profiler.test.ts` and `profiler.trails.test.ts`
  pass unchanged.
- `pnpm parity:changed` passes with no new receipt or baseline row.
