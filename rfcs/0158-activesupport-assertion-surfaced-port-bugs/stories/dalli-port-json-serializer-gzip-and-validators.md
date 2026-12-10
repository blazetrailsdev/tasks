---
title: "dalli: port JSONSerializer, GzipCompressor, routing/delete option validators"
status: draft
updated: 2026-12-10
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Dalli v5.5.0 surface not yet ported by trails#11329: `Dalli::JSONSerializer` (named in the warning at `value_serializer.rb:103`), `Dalli::GzipCompressor` (`lib/dalli/compressor.rb`), and `Client#validate_routing_tokens!` / `#validate_delete_options!` (`lib/dalli/client.rb`).

## Acceptance criteria

- Each is ported at its Rails name into `packages/dalli/lib/`, with its upstream tests.
