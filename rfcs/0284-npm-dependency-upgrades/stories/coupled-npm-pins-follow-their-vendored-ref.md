---
title: "Coupled npm pins move with their vendored ref, by test"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11719
claim: "2026-12-22T18:04:40Z"
assignee: "coupled-npm-pins-follow-their-vendored-ref"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation", rule 4. `@rails/actioncable`, `@rails/actiontext` and `@rails/activestorage`
follow the `rails` ref in `vendor/sources.ts` and are pinned in six manifest entries.
`@37signals/lexxy` (`packages/lexxy`, `examples/chat`) follows the `lexxy` ref, and `trix` in
`packages/lexxy` follows that ref's own manifest. On 2026-12-21 Rails is at v8.1.4.1 and `@rails/*` is
still 8.0.200; `rails-npm-companions-move-to-8-1-with-the-flip` moves it.

## Acceptance criteria

- [ ] A test fails when a `@rails/*` pin is not the npm release of the vendored Rails ref, or two manifests pin different versions
- [ ] The same for `@37signals/lexxy` against the `lexxy` ref, and for `trix` in `packages/lexxy` against that ref's manifest
- [ ] `vendor/README.md` § "Upgrading a source" names the npm pins that move in the flip PR
