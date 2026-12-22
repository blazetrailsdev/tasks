---
title: "Move the @rails/* npm pins to 8.1 with the Rails flip"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: rails-line
packages: ["actioncable", "actiontext", "lexxy", "browser-runtime"]
deps: ["flip-the-rails-ref-to-v8-1-4-1"]
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11705
claim: "2026-12-22T12:50:30Z"
assignee: "rails-npm-companions-move-to-8-1-with-the-flip"
blocked-by: null
closed-reason: null
---

## Context

trails pins Rails' own npm packages to the vendored Rails line, exactly:

- `packages/actioncable/package.json:68` `@rails/actioncable 8.0.200` (dev), and
  `packages/browser-runtime/package.json:33` (runtime dependency)
- `packages/actiontext/package.json:60` and `packages/lexxy/package.json:59`
  `@rails/actiontext 8.0.200`
- `packages/lexxy/package.json:60` `@rails/activestorage 8.0.200`

npm's latest is 8.1.401 for all three. The 2026-12-08 dependency sweep left them
alone because they track `vendor/rails/v8.0.5.2`: actioncable's
`published-client.trails.test.ts` runs the published client against the ported
server. The rails-8-1-upgrade-workflow RFC has no story that moves them, and its § 3
dependent-source list covers gems only.

Related and deliberately not filed: `@37signals/lexxy` (0.9.24; latest 1.0.4) and
lexxy's `trix 2.1.12` follow `vendor/lexxy/v0.9.24`, which `vendor/sources.ts`
pins to Campfire's `Gemfile.lock`, so they move only with that vendored ref.

## Acceptance criteria

- [ ] With (or directly after) `flip-the-rails-ref-to-v8-1-4-1`, the three `@rails/*`
      pins move to the 8.1 release that matches v8.1.4.1, in all five manifest entries.
- [ ] `packages/actioncable/test/published-client.trails.test.ts`, the actiontext and
      lexxy system tests, and the playground (browser-runtime bundles the cable
      client) pass on the new versions.
- [ ] `pnpm papers --write` is run.
