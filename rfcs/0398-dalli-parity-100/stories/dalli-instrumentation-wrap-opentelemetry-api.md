---
title: "dalli-instrumentation-wrap-opentelemetry-api"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

`Dalli::Instrumentation.tracer` (vendor/dalli/v5.5.0/lib/dalli/instrumentation.rb) reads `OpenTelemetry.tracer_provider.tracer('dalli', VERSION)` when the OpenTelemetry gem is loaded. The port (packages/dalli/lib/instrumentation.ts) reads a `TopLevel.OpenTelemetry` seat that nothing fills, and calls `inSpan`, which the npm `@opentelemetry/api` package does not have. As a result, tracing cannot turn on with the real Node package. The operator's ruling is that gem-backed ports wrap the matching npm package rather than leave an empty seat. trails#11606 could not add the dependency because of its no-new-runtime-deps rule.

## Acceptance criteria

- [ ] `Instrumentation.tracer` resolves a tracer from `@opentelemetry/api` (`trace.getTracer('dalli', VERSION)`) when that package is installed, as an optional peer dependency.
- [ ] `trace` / `traceWithResult` run the block inside `startActiveSpan` with kind CLIENT, and end the span after the block's promise settles.
- [ ] Tests cover enabled and disabled tracing against the real API with an in-memory exporter.
