---
title: "autolink: type the view host instead of any"
status: in-progress
updated: 2026-12-04
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["autolink"]
deps: ["autolink-extract-to-own-pr"]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11077
claim: "2026-12-04T01:04:45Z"
assignee: "autolink-extract-to-own-pr"
blocked-by: null
closed-reason: null
---

## Context

`packages/autolink/lib/helpers.ts` declares `type View = any` (with an eslint-disable) as the `this` of `autoLink`, `autoLinkUrls`, `autoLinkEmailAddresses` and `conditionalSanitize`. The methods only need what `TextHelper` already requires of its host (`sanitize`, `contentTag`, `mailTo` reached through `.call(this, …)`), which actionview exports as `TagHelperHost` and friends.

## Acceptance criteria

- `View` is a real host type built from actionview's exported helper host types; no `any`, no eslint-disable.
- `autoLink`'s public signature types its arguments as rails_autolink's: `(text, options = {}, &block)` plus the legacy `(text, link, html_options)` positional arm the body already handles.
