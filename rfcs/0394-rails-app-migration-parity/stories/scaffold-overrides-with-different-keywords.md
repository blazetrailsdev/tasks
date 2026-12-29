---
title: "scaffold-overrides-with-different-keywords"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

# Scaffolded overrides with different keyword arguments typecheck

## Context

`ScaffoldedFile#parameters` (`packages/app-parity/lib/scaffold.ts`) turns Ruby keywords into a trailing options object. When a subclass overrides a method with other optional keywords, the two object types have no key in common and TypeScript rejects the override (TS2416). Ruby allows it.

Seen with `trails-parity gem init flipper`: `Flipper::Adapters::Memory#import(source, keep_newer: false)` against `Flipper::Cloud::SharedMemory#import(source, recopy: false)` (`lib/flipper/cloud/shared_memory.rb:27`).

## Acceptance criteria

- [ ] An override whose optional keywords differ from the ones of the method it overrides is scaffolded so that both files typecheck, with every Ruby keyword still named.
- [ ] `packages/app-parity/test/scaffold.test.ts` covers it.
