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
`allow-browser-parses-with-ua-parser-js-not-the-useragent-gem` was blocked on the operator decision to vendor and port this gem. Approving
this RFC was that decision. That story now lives in the `useragent-extraction`
RFC, which also lands this port on main.

## Acceptance criteria

- [ ] useragent 0.16.11 vendored, `packages/useragent` created (on main through `useragent-land-on-main`)
- [ ] the new package registered as a new package needs (`ci.yml` lanes, the workspace guard fixture, `vendor/sources.ts`)
- [ ] in scope, with their specs ported and passing: `UserAgent.parse`, `UserAgent::Version`, `UserAgent::Comparable`, operating-system detection, and the browser classes `BrowserBlocker` compares and platform_agent reads (`Chrome`, `Edge`, `Gecko`, `InternetExplorer`, `Opera`, `Webkit`; useragent has no `Firefox` or `Safari` class: `Gecko` reports Firefox and `Webkit` reports Safari); this is all the `AllowBrowser` story needs
- [ ] the remaining browser classes and their specs filed as the follow-up story `useragent-remaining-browsers` (now in the `useragent-extraction` RFC, where `AllowBrowser` does not wait on it but full parity enrollment does)
