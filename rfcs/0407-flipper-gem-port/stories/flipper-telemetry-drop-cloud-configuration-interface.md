---
title: "flipper: type telemetry with the ported Cloud::Configuration"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps:
  - flipper-cloud-configuration
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12216
claim: "2027-01-02T12:31:41Z"
assignee: "flipper-cloud-refill-empty-memory-on-each-adapter"
blocked-by: null
closed-reason: null
---

## Context

The telemetry port (trails#12119) came before `Flipper::Cloud::Configuration`, so
`packages/flipper/lib/cloud/telemetry.ts:25` exports a structural interface,
`CloudConfiguration` (`telemetry`, `endpointKey()`, `httpClient()`, `log()`,
`instrument()`), with no Ruby counterpart. `Telemetry`, `Submitter`
(`lib/cloud/telemetry/submitter.ts:34`) and `Instrumenter`
(`lib/cloud/telemetry/instrumenter.ts:9`) type their `cloudConfiguration` with it.

Upstream passes the one class: `Telemetry.instance_for(self)` in
`vendor/flipper/v1.5.1/lib/flipper/cloud/configuration.rb:354-370`
(`setup_telemetry`), and the methods telemetry calls are
`configuration.rb:91` (`telemetry`), `:169` (`http_client`), `:174` (`log`),
`:179` (`instrument`) and `:188` (`endpoint_key`).

`flipper-cloud-configuration` ports that class but does not name this cleanup.

## Acceptance criteria

- [ ] `Telemetry`, `Submitter` and `Instrumenter` type `cloudConfiguration` with the
      ported `Configuration` class (a type-only import, so no import cycle is added),
      and the exported `CloudConfiguration` interface is deleted.
- [ ] `test/flipper/cloud/telemetry.trails.test.ts` builds a `Configuration` instead of
      an object literal of that shape.
