---
title: "pagy-class-reads-treat-false-as-set"
status: done
updated: 2026-12-27
rfc: "0283-pagy-kaminari-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11952
claim: "2026-12-27T18:59:13Z"
assignee: "pagy-class-reads-treat-false-as-set"
blocked-by: null
closed-reason: null
---

## Context

Found while working on trails#11920, which fixes the same class in `deprecated.ts`, `Request#resolve_limit` and the toolbox helpers. These remaining pagy reads are by truthiness in Ruby, so `false` counts as unset, but the ports test only for `null`. Ruby paths are under `vendor/pagy/43.8.9/gem/lib/pagy/`, trails paths under `packages/pagy/lib/`.

- `classes/request.rb:24-25` (`@options[:page_key] || DEFAULT[:page_key]`, `@params.dig(...) || @params[page_key]`) is `classes/request.ts:77,82,85`.
- `modules/abilities/linkable.rb:55` (`if root_key`) is `modules/abilities/linkable.ts:71`.
- `classes/keyset/keyset.rb:62` (`@options[:keyset] || extract_keyset`) is `classes/keyset/keyset.ts:127`.
- `classes/calendar/calendar.rb:69,72` (`[:page_key] || DEFAULT[:page_key]`) is `classes/calendar/calendar.ts:121,126`, and `calendar.rb:99` (`if root_key`) is `calendar.ts:154`.
- `classes/calendar/quarter.rb:16` (`options[:format] || @options[:format]`) is `classes/calendar/quarter.ts:19`.
- `classes/offset/countless.rb:51,57` (`@last || target_last`, `page || 1`) is `classes/offset/countless.ts:88,94`.
- `classes/offset/countish.rb:11` (`page || 1`) is `classes/offset/countish.ts:7`.

The first commit of trails#11920 (503d1b4fe9) holds a working version of these changes with tests.

## Acceptance criteria

- Each read above treats both `null` and `false` as unset, in Ruby's branch order, and still treats `0` and `""` as set.
- A pagy test covers each and fails before the change.
