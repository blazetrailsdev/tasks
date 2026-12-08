---
title: "libxml-ruby, chunky-png and tzinfo port their to_a / to_h / dup / inspect members and join both protocol enrollments"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: protocol
packages:
  - "chunky-png"
  - "libxml-ruby"
  - "parity"
  - "tzinfo"
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11254
claim: "2026-12-08T11:30:01Z"
assignee: "protocol-libxml-chunky-png-tzinfo"
blocked-by: null
closed-reason: null
---

## Context

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding these to `enrollment.protocolDefinition` reports:

- libxml-ruby `attr.rb`: `LibXML::XML::Attr#to_a`, `#to_h`; `node.rb`: `LibXML::XML::Node#dup`
- chunky-png `canvas.rb`: `ChunkyPNG::Canvas#inspect`; `dimension.rb`: `Dimension#to_a`; `point.rb`: `Point#to_a`
- tzinfo `data_sources/zoneinfo_data_source.rb`: `ZoneinfoDataSource#inspect`; `time_with_offset.rb`: `TimeWithOffset#to_a`

## Acceptance criteria

- `pnpm parity:api` reports none of the missing members above, and `pnpm parity:api:calls` is green, with `libxml-ruby`, `chunky-png` and `tzinfo` added to both `enrollment.protocolDefinition` and `enrollment.protocolCall` in `parity.config.ts`.
- Each member is ported from the cited Ruby body by CLAUDE.md § "Fidelity is the job": `dup` / `initialize_copy` through `rbObjDup` and the `initializeCopy` hook, `inspect` matching Ruby's string.
