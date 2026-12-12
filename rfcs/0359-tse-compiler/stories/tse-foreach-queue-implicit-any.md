---
title: "The awaited forEach queue is not an implicit any"
status: in-progress
updated: 2026-12-12
rfc: "0359-tse-compiler"
cluster: null
packages: ["tse-compiler", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11373
claim: "2026-12-12T02:50:00Z"
assignee: "tse-foreach-queue-implicit-any"
blocked-by: null
closed-reason: null
---

## Context

An awaited `forEach` body is rewritten onto a per-loop queue (#11306). The queue was declared `let _tseQ0;`, with no type and no initializer, so an app that typechecks its views under `noImplicitAny` fails with TS7034/TS7005 on every such template. trailmap hit it on three views when bumping to 0.1.0-alpha0.11.

## Acceptance criteria

- The emitted queue has an inferred type and names no free identifier (the view's free-name lookup must not see it).
- tse-hygiene's strict fixtures include a `forEach` whose body awaits a render, and it fails without the fix.
