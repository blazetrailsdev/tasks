---
title: "Score each gem by its own methods, not by the package that ports it"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

`classifyGems` (`packages/app-parity/lib/deps.ts:138`) gives a gem the score of the whole trails package that ports it. Several packages port more than one gem in `packages/app-parity/lib/gem-registry.json`: `@blazetrails/actionview` (`actionview`, `rails-dom-testing`), `@blazetrails/html-sanitizer` (`loofah`, `rails-html-sanitizer`), `@blazetrails/oauth2` (`oauth2`, `auth-sanitizer`, `snaky_hash`), `@blazetrails/lograge`, `@blazetrails/letter-opener`, `@blazetrails/rack-contrib`, `@blazetrails/omniauth-openid` and `@blazetrails/state-machines-diagram`.

So one method missing anywhere in a package makes each of its gems `partial`. Seen while verifying trails#11936: trailmap's `rails-dom-testing` is reported as `partial: 1 of 3220 methods missing`. The 3220 are the methods of all of `@blazetrails/actionview`. It counts as not ported on the `deps` surface and is listed by `trails-parity plan gems`.

The scores come from `packageScores` (`packages/parity/lib/api-compare/readiness-manifest.ts:91`), which sums the comparison units by npm package name; `packages/parity/lib/app-compare.ts:37` writes them to the manifest.

## Acceptance criteria

- [ ] The manifest scores each gem from the methods of its own vendored source, not from its npm package's total.
- [ ] A gem is `partial` only when one of its own methods is missing, and its line shows its own total.
- [ ] A test covers a package that ports two gems, with a method missing from one of them only.
