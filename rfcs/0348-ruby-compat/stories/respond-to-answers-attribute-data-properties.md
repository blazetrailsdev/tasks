---
title: "rbObjRespondTo answers true for a data property ported from a Ruby attr reader"
status: draft
updated: 2026-12-19
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbObjRespondTo(obj, mid)` (`packages/ruby-compat/lib/object.ts:2030`) falls through to `basicObjRespondTo`, which answers `false` when `mid` names a plain data property. A Ruby `attr_accessor` / `attr_reader` defines a method, so `respond_to?` is true.

Observed in trails#11564: with `static logger: Logger | null = null` on `Trails`, `LogSubscriber.logger` (`packages/activesupport/lib/log-subscriber.ts:55-59`) checks `rbObjRespondTo(TopLevel.Trails, "logger")`, which is Rails' `Rails.respond_to?(:logger)` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/log_subscriber.rb:94-98`). The check answered `false`, so the subscriber logger stayed `null`. trails#11564 worked around it by making `Trails.logger` a get/set accessor. Every other port that models a Ruby `attr_*` as a data property has the same blind spot.

## Acceptance criteria

- [ ] `rbObjRespondTo` answers `true` for an own or inherited data property that is the port of a Ruby attribute reader, with the same visibility rules it already applies to accessors and methods.
- [ ] A ruby-compat test covers a static data property and an instance data property.
