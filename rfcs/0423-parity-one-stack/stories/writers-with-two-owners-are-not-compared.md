---
title: "A set accessor two owners declare is not compared with its Ruby writer"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

trails#11967 pairs a Ruby `x=` with its `set x` accessor and lists the ones it cannot pair in `unpairedWriters` (`packages/parity/lib/api-compare/compare.ts`). Seven have no written TS body to read. These others do have one, and are refused because the resolution cannot choose:

- "several owners declare the accessor": `LookupContext#formats=` and `#locale=` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/lookup_context.rb:263`, `:290`), `json_encoder=` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb:241`), `Addressable::URI#site=` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1655`).
- "another Ruby definition holds the accessor": `LoggerSilence#local_level=` in `broadcast-logger.ts` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/broadcast_logger.rb:107`), `allowed_redirect_hosts=` (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/redirecting.rb:37`).

An arm any of these accessors adds is not reported. `a-ruby-writer-that-only-assigns-is-not-paired` adds three more to the list: `ActionView::Rendering#locale=`, `destroyed_by_association=` and `Integration::Runner#app=`.

## Acceptance criteria

- Each writer above is a pair in `call-skeletons.json`, or its port is moved so that one owner declares it.
- A writer that still cannot be paired keeps its `unpairedWriters` row, and the reason names the competing owners.
- Each arm row this uncovers is converged or filed with its Ruby `file:line`.
