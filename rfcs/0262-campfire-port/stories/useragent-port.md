---
title: "useragent: port the gem"
status: in-progress
updated: 2026-11-29
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: [useragent]
deps: []
deps-rfc: []
est-loc: 650
priority: null
pr: trails#10888
claim: "2026-11-28T23:55:07Z"
assignee: "campfire-port-mega"
blocked-by: null
---

## Context

RFC § Design. 1,531 lines, needed by platform_agent. `UserAgent.parse`,
the browser classes, `Version` comparison and operating-system detection.

Rails itself reads this gem: `ActionController::AllowBrowser`'s
`BrowserBlocker` parses with `UserAgent.parse`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/allow_browser.rb:89-91`).
trails parses with ua-parser-js instead, and
`allow-browser-parses-with-ua-parser-js-not-the-useragent-gem` (now in the `useragent-extraction` RFC) is
blocked on the operator decision to vendor and port this gem. Approving this
RFC is that decision; this story unblocks that one.

## Acceptance criteria

- [ ] useragent 0.16.11 vendored, `packages/useragent` created (on main through `useragent-land-on-main`)
- [ ] `pnpm tasks status-set allow-browser-parses-with-ua-parser-js-not-the-useragent-gem ready` run on merge, with its `blocked-by` cleared
- [ ] the new package registered as a new package needs (`ci.yml` lanes, the workspace guard fixture, `vendor/sources.ts`)
- [ ] in scope, with their specs ported and passing: `UserAgent.parse`, `UserAgent::Version`, `UserAgent::Comparable`, operating-system detection, and the browser classes `BrowserBlocker` compares and platform_agent reads (`Chrome`, `Edge`, `Firefox`, `Opera`, `Safari`, `InternetExplorer`, `Webkit`); this is all RFC 0141's `AllowBrowser` story needs
- [ ] the remaining browser classes and their specs filed as the follow-up story `useragent-remaining-browsers` (now in the `useragent-extraction` RFC, where `AllowBrowser` does not wait on it but full parity enrollment does)
