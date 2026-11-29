---
title: "useragent: port the remaining browser classes"
status: draft
updated: 2026-11-29
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["useragent"]
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`useragent-port` (RFC 0262) ported `UserAgent.parse`, `Version`, `Comparable`,
`OperatingSystems` and the browser classes `AllowBrowser` and platform_agent
read: `Chrome`, `Edge`, `Gecko`, `InternetExplorer`, `Opera`, `Webkit`
(`packages/useragent/lib/browsers/*.ts`). `Browsers::ALL`
(`packages/useragent/lib/browsers.ts`) lists only those six, so a user agent
the gem classifies with one of the remaining classes falls through to the next
ported one (a Vivaldi agent parses as `Chrome`).

Remaining, under `vendor/useragent/v0.16.11/lib/user_agent/browsers/`:
`apple_core_media.rb`, `itunes.rb`, `libavformat.rb`, `playstation.rb`,
`podcast_addict.rb`, `vivaldi.rb`, `wechat_browser.rb`,
`windows_media_player.rb`; and their specs under
`vendor/useragent/v0.16.11/spec/browsers/` (`apple_core_media`, `bot`,
`chrome_lighthouse`, `iron`, `itunes`, `libavformat`, `other`,
`playstation`, `podcast_addict`, `vivaldi`, `wechat_browser`,
`windows_media_player`). The browser specs translate mechanically, as the six
ported ones did.

## Acceptance criteria

- [ ] each remaining browser class ported to `packages/useragent/lib/browsers/`
- [ ] `Browsers.ALL` lists every class in the gem's order (`browsers.rb:22-37`)
- [ ] each remaining browser spec ported and passing
